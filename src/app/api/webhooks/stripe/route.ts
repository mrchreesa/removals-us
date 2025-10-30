import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

if (!stripeSecretKey) {
	console.warn("STRIPE_SECRET_KEY is not set. Stripe webhooks will not work.");
}

if (!webhookSecret) {
	console.warn("STRIPE_WEBHOOK_SECRET is not set. Stripe webhooks will not work.");
}

const stripe = stripeSecretKey
	? new Stripe(stripeSecretKey, {
			apiVersion: "2025-09-30.clover",
	  })
	: (null as unknown as Stripe);

export async function POST(request: NextRequest) {
	if (!stripe || !webhookSecret) {
		return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
	}

	try {
		const body = await request.text();
		const signature = request.headers.get("stripe-signature");

		if (!signature) {
			console.error("No stripe-signature header found");
			return NextResponse.json({ error: "No signature" }, { status: 400 });
		}

		// Verify webhook signature
		let event: Stripe.Event;
		try {
			event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
		} catch (err: any) {
			console.error("Webhook signature verification failed:", err.message);
			return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
		}

		console.log(`📨 Stripe webhook received: ${event.type}`);

		// Handle the event
		switch (event.type) {
			case "checkout.session.completed": {
				const session = event.data.object as Stripe.Checkout.Session;
				console.log("✅ Checkout session completed:", session.id);
				console.log("Session payment_status:", session.payment_status);
				console.log("Session status:", session.status);
				console.log("Session metadata:", JSON.stringify(session.metadata, null, 2));

				// Get booking ID from metadata
				let bookingId = session.metadata?.bookingId;
				if (!bookingId) {
					console.error("❌ No bookingId in session metadata");
					console.error("Available metadata keys:", Object.keys(session.metadata || {}));
					break;
				}

				// Ensure bookingId is a string (Strapi IDs can be numbers or strings)
				bookingId = String(bookingId).trim();
				if (!bookingId || bookingId === "undefined" || bookingId === "null") {
					console.error(`❌ Invalid bookingId: ${session.metadata?.bookingId}`);
					break;
				}

				// Check if this is a completed session with successful payment
				// session.status === "complete" means the session completed successfully
				// payment_status can be "paid" (card payments) or "unpaid" (for async payments like bank transfers)
				if (session.status === "complete" && session.payment_status === "paid") {
					console.log(`📝 Attempting to update booking ID: ${bookingId} to paid status`);

					try {
						await updateBookingPaymentStatus(bookingId, {
							paymentStatus: "paid",
							stripeSessionId: session.id,
							status: "confirmed",
						});
						console.log(`✅ Successfully updated booking ${bookingId} to paid status`);
					} catch (error: any) {
						console.error(`❌ Failed to update booking ${bookingId}:`, error.message);
						console.error("Full error:", error);
						// Don't throw - we still want to return 200 to Stripe
					}
				} else if (session.status === "complete" && session.payment_status === "unpaid") {
					console.log(`⏳ Payment status is 'unpaid' (async payment). Will wait for async_payment_succeeded event.`);
				} else {
					console.log(`⏳ Session status: '${session.status}', payment status: '${session.payment_status}'. Not updating yet.`);
				}
				break;
			}

			case "checkout.session.async_payment_succeeded": {
				const session = event.data.object as Stripe.Checkout.Session;
				console.log("✅ Async payment succeeded:", session.id);
				console.log("Session metadata:", JSON.stringify(session.metadata, null, 2));

				let bookingId = session.metadata?.bookingId;
				if (!bookingId) {
					console.error("❌ No bookingId in session metadata");
					break;
				}

				// Ensure bookingId is a string
				bookingId = String(bookingId).trim();
				if (!bookingId || bookingId === "undefined" || bookingId === "null") {
					console.error(`❌ Invalid bookingId: ${session.metadata?.bookingId}`);
					break;
				}

				console.log(`📝 Attempting to update booking ID: ${bookingId} to paid status (async payment)`);

				try {
					await updateBookingPaymentStatus(bookingId, {
						paymentStatus: "paid",
						stripeSessionId: session.id,
						status: "confirmed",
					});
					console.log(`✅ Successfully updated booking ${bookingId} to paid status (async payment)`);
				} catch (error: any) {
					console.error(`❌ Failed to update booking ${bookingId}:`, error.message);
					console.error("Full error:", error);
					// Don't throw - we still want to return 200 to Stripe
				}
				break;
			}

			case "checkout.session.async_payment_failed": {
				const session = event.data.object as Stripe.Checkout.Session;
				console.log("❌ Async payment failed:", session.id);

				let bookingId = session.metadata?.bookingId;
				if (bookingId) {
					bookingId = String(bookingId).trim();
					if (bookingId && bookingId !== "undefined" && bookingId !== "null") {
						try {
							await updateBookingPaymentStatus(bookingId, {
								paymentStatus: "failed",
								stripeSessionId: session.id,
							});
							console.log(`⏰ Updated booking ${bookingId} to failed status (async payment failed)`);
						} catch (error: any) {
							console.error(`❌ Failed to update booking ${bookingId}:`, error.message);
						}
					}
				}
				break;
			}

			case "checkout.session.expired": {
				const session = event.data.object as Stripe.Checkout.Session;
				console.log("⏰ Checkout session expired:", session.id);

				let bookingId = session.metadata?.bookingId;
				if (bookingId) {
					bookingId = String(bookingId).trim();
					if (bookingId && bookingId !== "undefined" && bookingId !== "null") {
						try {
							await updateBookingPaymentStatus(bookingId, {
								paymentStatus: "failed",
								stripeSessionId: session.id,
							});
							console.log(`⏰ Updated booking ${bookingId} to failed status (expired)`);
						} catch (error: any) {
							console.error(`❌ Failed to update booking ${bookingId}:`, error.message);
						}
					}
				}
				break;
			}

			case "payment_intent.payment_failed": {
				const paymentIntent = event.data.object as Stripe.PaymentIntent;
				console.log("❌ Payment failed:", paymentIntent.id);
				// Note: checkout.session events are more reliable for session-based flows
				break;
			}

			case "charge.refunded": {
				const charge = event.data.object as Stripe.Charge;
				console.log("💰 Charge refunded:", charge.id);

				// Try to find booking by session ID from charge metadata
				// You might need to implement a lookup mechanism
				break;
			}

			default:
				console.log(`ℹ️ Unhandled event type: ${event.type}`);
		}

		return NextResponse.json({ received: true }, { status: 200 });
	} catch (error: any) {
		console.error("Webhook handler error:", error);
		return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
	}
}

/**
 * Update booking payment status in Strapi
 */
async function updateBookingPaymentStatus(
	bookingId: string,
	updates: {
		paymentStatus: string;
		stripeSessionId: string;
		status?: string;
	}
) {
	try {
		const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
		const strapiToken = process.env.STRAPI_API_TOKEN;

		if (!strapiUrl || !strapiToken) {
			throw new Error("Strapi configuration missing");
		}

		const updateUrl = `${strapiUrl}/api/bookings/${bookingId}`;
		console.log(`📡 Calling Strapi API: PUT ${updateUrl}`);
		console.log(`📦 Update payload:`, JSON.stringify(updates, null, 2));

		const response = await fetch(updateUrl, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
				"Authorization": `Bearer ${strapiToken}`,
			},
			body: JSON.stringify({ data: updates }),
		});

		console.log(`📡 Strapi API response status: ${response.status} ${response.statusText}`);

		if (!response.ok) {
			const responseText = await response.text();
			let errorData;
			try {
				errorData = JSON.parse(responseText);
			} catch (e) {
				// Response is not JSON
				console.error(`❌ Strapi API error response (non-JSON):`, responseText);
				throw new Error(`Failed to update booking: ${response.status} ${response.statusText}`);
			}
			console.error(`❌ Strapi API error response:`, JSON.stringify(errorData, null, 2));
			throw new Error(`Failed to update booking: ${errorData.error?.message || errorData.message || response.statusText}`);
		}

		const responseText = await response.text();
		let result;
		try {
			result = JSON.parse(responseText);
		} catch (e) {
			console.error(`❌ Strapi API response is not valid JSON:`, responseText);
			throw new Error("Invalid JSON response from Strapi API");
		}

		console.log(`✅ Strapi API success:`, JSON.stringify(result, null, 2));

		// Verify the update was successful by checking the response
		if (result.data?.paymentStatus !== updates.paymentStatus) {
			console.warn(`⚠️ Warning: Payment status might not have been updated correctly. Expected: ${updates.paymentStatus}, Got: ${result.data?.paymentStatus}`);
		}

		return result;
	} catch (error: any) {
		console.error("❌ Error updating booking payment status:", error);
		throw error;
	}
}
