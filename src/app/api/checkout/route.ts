import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Create Stripe client with secret key
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
	console.warn("STRIPE_SECRET_KEY is not set. Stripe Checkout will not work.");
}

const stripe = stripeSecretKey
	? new Stripe(stripeSecretKey, {
			apiVersion: "2025-09-30.clover",
	  })
	: (null as unknown as Stripe);

export async function POST(request: NextRequest) {
	try {
		if (!stripe) {
			return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
		}

		const body = await request.json();
		console.log("📥 Checkout request body:", JSON.stringify(body, null, 2));
		// Expect shape: { lineItems: [{ name, amount, quantity, description? }], metadata?, mode?, customer_email? }
		// amount expected in smallest currency unit (e.g., pence)

		const { lineItems, metadata, mode = "payment", customer_email } = body || {};

		if (!Array.isArray(lineItems) || lineItems.length === 0) {
			return NextResponse.json({ error: "Missing line items" }, { status: 400 });
		}

		const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
		console.log("🌐 Checkout origin:", origin);

		const session = await stripe.checkout.sessions.create({
			mode,
			payment_method_types: ["card"],
			line_items: lineItems.map((li: any) => ({
				price_data: {
					currency: "gbp",
					product_data: {
						name: li.name,
						description: li.description,
					},
					unit_amount: li.amount, // in pence
				},
				quantity: li.quantity || 1,
			})),
			success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
			cancel_url: `${origin}/cancel`,
			metadata: metadata || {},
			customer_email,
		});

		console.log("✅ Stripe session created:", session.id, "metadata:", session.metadata);

		return NextResponse.json({ url: session.url }, { status: 200 });
	} catch (err: any) {
		console.error("Stripe checkout session error:", err);
		return NextResponse.json({ error: err.message || "Failed to create checkout session" }, { status: 500 });
	}
}
