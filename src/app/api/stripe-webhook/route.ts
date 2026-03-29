import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { Collection } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import { mongoDBBookingService } from "@/services/mongodb-booking.service";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const stripe = stripeSecretKey
	? new Stripe(stripeSecretKey, {
			apiVersion: "2025-09-30.clover",
	  })
	: null;

const WEBHOOK_EVENTS_COLLECTION = "stripe_webhook_events";
const WEBHOOK_PROCESSING_LEASE_MS = 5 * 60 * 1000;

interface StripeWebhookEventRecord {
	eventId: string;
	type: string;
	bookingId: string | null;
	status: "processing" | "processed" | "failed";
	createdAt: Date;
	updatedAt: Date;
	processedAt?: Date;
	leaseExpiresAt?: Date;
	lastError?: string | null;
}

let webhookEventsCollectionPromise: Promise<Collection<StripeWebhookEventRecord>> | undefined;

async function getWebhookEventsCollection() {
	if (!webhookEventsCollectionPromise) {
		webhookEventsCollectionPromise = (async () => {
			const db = await getDatabase();
			const collection = db.collection<StripeWebhookEventRecord>(WEBHOOK_EVENTS_COLLECTION);
			await collection.createIndex({ eventId: 1 }, { unique: true });
			return collection;
		})().catch((error) => {
			webhookEventsCollectionPromise = undefined;
			throw error;
		});
	}

	return webhookEventsCollectionPromise;
}

function isDuplicateKeyError(error: unknown): error is { code: number } {
	return typeof error === "object" && error !== null && "code" in error && (error as { code: number }).code === 11000;
}

async function acquireEventLease(eventId: string, type: string, bookingId: string | null) {
	const collection = await getWebhookEventsCollection();
	const now = new Date();
	const leaseExpiresAt = new Date(now.getTime() + WEBHOOK_PROCESSING_LEASE_MS);

	try {
		const result = await collection.updateOne(
			{
				eventId,
				status: { $ne: "processed" },
				$or: [{ leaseExpiresAt: { $exists: false } }, { leaseExpiresAt: { $lt: now } }],
			},
			{
				$setOnInsert: {
					eventId,
					createdAt: now,
				},
				$set: {
					type,
					bookingId,
					status: "processing",
					updatedAt: now,
					leaseExpiresAt,
					lastError: null,
				},
			},
			{ upsert: true }
		);

		return result.upsertedCount > 0 || result.modifiedCount > 0;
	} catch (error) {
		if (!isDuplicateKeyError(error)) {
			throw error;
		}

		const existing = await collection.findOne({ eventId });
		if (!existing) {
			return false;
		}

		if (existing.status === "processed") {
			return false;
		}

		if (existing.leaseExpiresAt && existing.leaseExpiresAt >= now) {
			return false;
		}

		return false;
	}
}

async function markEventProcessed(eventId: string, bookingId: string | null) {
	const collection = await getWebhookEventsCollection();
	const now = new Date();

	await collection.updateOne(
		{ eventId },
		{
			$set: {
				bookingId,
				status: "processed",
				updatedAt: now,
				processedAt: now,
			},
			$unset: {
				leaseExpiresAt: "",
				lastError: "",
			},
		}
	);
}

async function markEventFailed(eventId: string, errorMessage: string) {
	const collection = await getWebhookEventsCollection();
	await collection.updateOne(
		{ eventId },
		{
			$set: {
				status: "failed",
				updatedAt: new Date(),
				lastError: errorMessage,
				leaseExpiresAt: new Date(0),
			},
		}
	);
}

export async function POST(request: NextRequest) {
	if (!stripe || !webhookSecret) {
		return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
	}

	try {
		const body = await request.text();
		const signature = request.headers.get("stripe-signature");

		if (!signature) {
			return NextResponse.json({ error: "No signature provided" }, { status: 400 });
		}

		let event: Stripe.Event;
		try {
			event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
		} catch (error: any) {
			return NextResponse.json({ error: `Webhook Error: ${error.message}` }, { status: 400 });
		}

		if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.expired") {
			console.log(`ℹ️ Unhandled Stripe event type: ${event.type}`);
			return NextResponse.json({ received: true }, { status: 200 });
		}

		const session = event.data.object as Stripe.Checkout.Session;
		const bookingId = getBookingId(session);
		const hasLease = await acquireEventLease(event.id, event.type, bookingId);

		if (!hasLease) {
			return NextResponse.json({ received: true, duplicate: true }, { status: 200 });
		}

		try {
			switch (event.type) {
				case "checkout.session.completed":
					await handleCheckoutSessionCompleted(session);
					break;
				case "checkout.session.expired":
					await handleCheckoutSessionExpired(session);
					break;
			}

			await markEventProcessed(event.id, bookingId);
		} catch (error: any) {
			await markEventFailed(event.id, error.message || "Webhook processing failed");
			throw error;
		}

		return NextResponse.json({ received: true }, { status: 200 });
	} catch (error: any) {
		console.error("❌ Webhook handler error:", error);
		return NextResponse.json({ error: "Webhook handler failed", details: error.message }, { status: 500 });
	}
}

function getBookingId(session: Stripe.Checkout.Session) {
	const bookingId = session.metadata?.bookingId;
	if (!bookingId) {
		return null;
	}

	const normalized = String(bookingId).trim();
	if (!normalized || normalized === "undefined" || normalized === "null") {
		return null;
	}

	return normalized;
}

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
	if (session.status !== "complete" || session.payment_status !== "paid") {
		return;
	}

	const bookingId = getBookingId(session);
	if (!bookingId) {
		console.warn("⚠️ No valid bookingId found in checkout.session.completed metadata");
		return;
	}

	const statusResult = await mongoDBBookingService.updateBookingStatus(bookingId, "confirmed");
	if (!statusResult.success) {
		throw new Error(statusResult.error || "Failed to update booking status");
	}

	const paymentResult = await mongoDBBookingService.updateBookingPaymentDetails(bookingId, {
		paymentStatus: "paid",
		paymentIntentId: typeof session.payment_intent === "string" ? session.payment_intent : undefined,
		stripeSessionId: session.id,
		amountPaid: session.amount_total ? session.amount_total / 100 : 0,
		currency: session.currency || "gbp",
		paidAt: new Date(),
	});

	if (!paymentResult.success) {
		throw new Error(paymentResult.error || "Failed to update payment details");
	}
}

async function handleCheckoutSessionExpired(session: Stripe.Checkout.Session) {
	const bookingId = getBookingId(session);
	if (!bookingId) {
		console.warn("⚠️ No valid bookingId found in checkout.session.expired metadata");
		return;
	}

	const paymentResult = await mongoDBBookingService.updateBookingPaymentDetails(bookingId, {
		paymentStatus: "failed",
		stripeSessionId: session.id,
		paymentFailureReason: "Checkout session expired",
	});

	if (!paymentResult.success) {
		throw new Error(paymentResult.error || "Failed to record payment failure");
	}
}
