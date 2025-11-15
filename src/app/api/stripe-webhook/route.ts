import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { mongoDBBookingService } from "@/services/mongodb-booking.service";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
	apiVersion: "2025-09-30.clover",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
	try {
		const body = await request.text();
		const headersList = await headers();
		const signature = headersList.get("stripe-signature");

		if (!signature) {
			console.error("❌ No Stripe signature found in request");
			return NextResponse.json({ error: "No signature provided" }, { status: 400 });
		}

		if (!webhookSecret) {
			console.error("❌ STRIPE_WEBHOOK_SECRET not configured");
			return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
		}

		// Verify the webhook signature
		let event: Stripe.Event;
		try {
			event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
		} catch (err: any) {
			console.error("❌ Webhook signature verification failed:", err.message);
			return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
		}

		console.log("✅ Webhook signature verified. Event type:", event.type);

		// Handle the event
		switch (event.type) {
			case "checkout.session.completed": {
				const session = event.data.object as Stripe.Checkout.Session;
				await handleCheckoutSessionCompleted(session);
				break;
			}

			case "payment_intent.succeeded": {
				const paymentIntent = event.data.object as Stripe.PaymentIntent;
				await handlePaymentIntentSucceeded(paymentIntent);
				break;
			}

			case "payment_intent.payment_failed": {
				const paymentIntent = event.data.object as Stripe.PaymentIntent;
				await handlePaymentIntentFailed(paymentIntent);
				break;
			}

			case "charge.succeeded": {
				const charge = event.data.object as Stripe.Charge;
				console.log("💳 Charge succeeded:", charge.id);
				// Additional charge handling if needed
				break;
			}

			case "charge.failed": {
				const charge = event.data.object as Stripe.Charge;
				console.log("❌ Charge failed:", charge.id);
				// Additional charge handling if needed
				break;
			}

			default:
				console.log(`ℹ️  Unhandled event type: ${event.type}`);
		}

		// Return a 200 response to acknowledge receipt of the event
		return NextResponse.json({ received: true }, { status: 200 });
	} catch (error: any) {
		console.error("❌ Webhook handler error:", error);
		return NextResponse.json({ error: "Webhook handler failed", details: error.message }, { status: 500 });
	}
}

/**
 * Handle successful checkout session completion
 */
async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
	console.log("🎉 Checkout session completed:", session.id);

	// Extract booking ID from metadata
	const bookingId = session.metadata?.bookingId;

	if (!bookingId) {
		console.warn("⚠️  No bookingId found in session metadata");
		return;
	}

	console.log("📦 Updating booking:", bookingId);

	// Update booking status to confirmed/paid
	const result = await mongoDBBookingService.updateBookingStatus(bookingId, "confirmed");

	if (result.success) {
		console.log("✅ Booking status updated to confirmed:", bookingId);

		// You can also update payment details if needed
		await mongoDBBookingService.updateBookingPaymentDetails(bookingId, {
			paymentStatus: "paid",
			paymentIntentId: session.payment_intent as string,
			stripeSessionId: session.id,
			amountPaid: session.amount_total ? session.amount_total / 100 : 0,
			currency: session.currency || "gbp",
			paidAt: new Date(),
		});

		console.log("✅ Payment details updated for booking:", bookingId);
	} else {
		console.error("❌ Failed to update booking status:", result.error);
	}
}

/**
 * Handle successful payment intent
 */
async function handlePaymentIntentSucceeded(paymentIntent: Stripe.PaymentIntent) {
	console.log("💰 Payment intent succeeded:", paymentIntent.id);

	// Extract booking ID from metadata
	const bookingId = paymentIntent.metadata?.bookingId;

	if (!bookingId) {
		console.warn("⚠️  No bookingId found in payment intent metadata");
		return;
	}

	console.log("📦 Processing payment for booking:", bookingId);

	// Update booking payment status
	const result = await mongoDBBookingService.updateBookingPaymentDetails(bookingId, {
		paymentStatus: "paid",
		paymentIntentId: paymentIntent.id,
		amountPaid: paymentIntent.amount / 100,
		currency: paymentIntent.currency,
		paidAt: new Date(),
	});

	if (result.success) {
		console.log("✅ Payment details updated for booking:", bookingId);
	} else {
		console.error("❌ Failed to update payment details:", result.error);
	}
}

/**
 * Handle failed payment intent
 */
async function handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent) {
	console.log("❌ Payment intent failed:", paymentIntent.id);

	// Extract booking ID from metadata
	const bookingId = paymentIntent.metadata?.bookingId;

	if (!bookingId) {
		console.warn("⚠️  No bookingId found in payment intent metadata");
		return;
	}

	console.log("📦 Marking payment as failed for booking:", bookingId);

	// Update booking payment status
	const result = await mongoDBBookingService.updateBookingPaymentDetails(bookingId, {
		paymentStatus: "failed",
		paymentIntentId: paymentIntent.id,
		paymentFailureReason: paymentIntent.last_payment_error?.message,
	});

	if (result.success) {
		console.log("✅ Payment failure recorded for booking:", bookingId);
	} else {
		console.error("❌ Failed to update payment failure:", result.error);
	}
}
