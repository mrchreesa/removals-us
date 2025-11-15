# Stripe Webhook Setup Guide

This guide explains how to set up Stripe webhooks to automatically update booking payment statuses in MongoDB.

## Overview

The webhook listens for Stripe payment events and automatically updates your MongoDB bookings with payment information. When a customer completes a payment, the webhook:

1. Verifies the request came from Stripe (using webhook signatures)
2. Updates the booking status to "confirmed"
3. Records payment details (payment intent ID, amount, currency, etc.)

## What's Been Implemented

### Files Created/Modified

1. **`/api/stripe-webhook/route.ts`** - Webhook endpoint that receives Stripe events
2. **`mongodb-booking.service.ts`** - Added payment tracking fields and update methods

### Events Handled

-   `checkout.session.completed` - When a Checkout session completes successfully
-   `payment_intent.succeeded` - When a payment is successful
-   `payment_intent.payment_failed` - When a payment fails

### Payment Fields Added to Bookings

Each booking now tracks:

-   `paymentStatus` - "unpaid" | "paid" | "failed" | "refunded"
-   `paymentIntentId` - Stripe Payment Intent ID
-   `stripeSessionId` - Stripe Checkout Session ID
-   `amountPaid` - Actual amount paid
-   `currency` - Payment currency
-   `paidAt` - Timestamp of successful payment
-   `paymentFailureReason` - Reason if payment failed

## Setup Instructions

### 1. Add Environment Variables

Add these to your `.env.local` file:

```bash
# Stripe Keys (already have these)
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Stripe Webhook Secret (add this)
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 2. Test Locally with Stripe CLI

Install the Stripe CLI if you haven't already:

```bash
# macOS
brew install stripe/stripe-cli/stripe

# Or download from https://stripe.com/docs/stripe-cli
```

Login to Stripe CLI:

```bash
stripe login
```

Forward webhook events to your local server:

```bash
stripe listen --forward-to http://localhost:3000/api/stripe-webhook
```

This command will output a webhook secret like `whsec_xxxxx`. Copy this and add it to your `.env.local`:

```bash
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
```

### 3. Test the Webhook Locally

In a new terminal, trigger a test event:

```bash
# Test checkout session completed
stripe trigger checkout.session.completed

# Test payment intent succeeded
stripe trigger payment_intent.succeeded
```

Watch your server logs to see the webhook processing.

### 4. Set Up Production Webhook

Once you're ready for production:

1. Go to [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/webhooks)

2. Click **"Add endpoint"**

3. Enter your production endpoint URL:

    ```
    https://yourdomain.com/api/stripe-webhook
    ```

4. Select events to listen to:

    - `checkout.session.completed`
    - `payment_intent.succeeded`
    - `payment_intent.payment_failed`

5. Click **"Add endpoint"**

6. Copy the **Signing secret** (starts with `whsec_`)

7. Add it to your production environment variables:
    ```bash
    STRIPE_WEBHOOK_SECRET=whsec_...
    ```

## How to Use with Bookings

### When Creating a Stripe Checkout Session

Make sure to pass the booking ID in the metadata:

```typescript
const session = await stripe.checkout.sessions.create({
	payment_method_types: ["card"],
	line_items: [
		{
			price_data: {
				currency: "gbp",
				product_data: {
					name: "Booking Service",
				},
				unit_amount: totalAmount * 100, // Convert to pence
			},
			quantity: 1,
		},
	],
	mode: "payment",
	success_url: `${YOUR_DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
	cancel_url: `${YOUR_DOMAIN}/cancel`,

	// IMPORTANT: Pass booking ID in metadata
	metadata: {
		bookingId: bookingId, // MongoDB booking ID
	},
});
```

### What Happens When Payment Succeeds

1. Customer completes payment on Stripe
2. Stripe sends `checkout.session.completed` event to your webhook
3. Webhook extracts `bookingId` from session metadata
4. Webhook updates MongoDB booking:
    - Sets `status` to "confirmed"
    - Sets `paymentStatus` to "paid"
    - Records `paymentIntentId`, `amountPaid`, `paidAt`, etc.

## Webhook Flow Diagram

```
Customer → Stripe Checkout → Payment Success
                                    ↓
                            Stripe Webhook Event
                                    ↓
                      /api/stripe-webhook endpoint
                                    ↓
                        Verify Signature ✓
                                    ↓
                    Extract bookingId from metadata
                                    ↓
              Update MongoDB with payment details
                                    ↓
                    Booking status → "confirmed"
                    Payment status → "paid"
```

## Security Features

### 1. Webhook Signature Verification

Every webhook request is verified using Stripe's signature to ensure it came from Stripe:

```typescript
const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
```

This prevents:

-   Fake webhook requests
-   Replay attacks
-   Unauthorized payment confirmations

### 2. Timestamp Validation

Stripe includes a timestamp in each webhook. Our code (via Stripe SDK) automatically rejects events that are too old (default: 5 minutes).

### 3. HTTPS Only (Production)

Webhooks only work over HTTPS in production, ensuring encrypted communication.

## Monitoring & Debugging

### View Webhook Events in Stripe Dashboard

1. Go to [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/webhooks)
2. Click on your webhook endpoint
3. View **Event deliveries** tab
4. See all events sent, responses, and any failures

### Check Your Server Logs

The webhook logs detailed information:

```bash
✅ Webhook signature verified. Event type: checkout.session.completed
🎉 Checkout session completed: cs_test_xxxxx
📦 Updating booking: 69189050a0f0e0612ae088a0
✅ Booking status updated to confirmed
✅ Payment details updated for booking
```

### Test Event Manually

You can manually resend events from Stripe Dashboard for testing:

1. Find the event in your Stripe Dashboard
2. Click **"Resend"**
3. Check your server logs

## Troubleshooting

### Webhook Returns 400 Error

**Problem**: `Webhook signature verification failed`

**Solution**:

-   Check that `STRIPE_WEBHOOK_SECRET` is correct
-   Make sure you're using the webhook secret for the correct environment (test vs live)
-   Verify the secret starts with `whsec_`

### Booking Not Updated

**Problem**: Payment succeeds but booking stays "pending"

**Solution**:

-   Check that `bookingId` is in the Stripe session metadata
-   Look at server logs for errors
-   Verify MongoDB connection is working
-   Check the booking ID is valid

### 500 Server Error

**Problem**: Webhook endpoint crashes

**Solution**:

-   Check server logs for error details
-   Verify MongoDB is running and accessible
-   Ensure all environment variables are set

## Testing Checklist

-   [ ] Stripe CLI installed and logged in
-   [ ] Webhook secret added to `.env.local`
-   [ ] Webhook endpoint running locally (`npm run dev`)
-   [ ] Stripe CLI forwarding events (`stripe listen --forward-to ...`)
-   [ ] Test event triggered successfully
-   [ ] Booking status updates in MongoDB
-   [ ] Payment details recorded correctly
-   [ ] Server logs show successful processing

## Production Checklist

-   [ ] Production webhook created in Stripe Dashboard
-   [ ] Production webhook secret added to environment variables
-   [ ] Events selected: `checkout.session.completed`, `payment_intent.succeeded`, `payment_intent.payment_failed`
-   [ ] Webhook endpoint URL is HTTPS
-   [ ] Test webhook with real payment in test mode
-   [ ] Monitor webhook deliveries in Stripe Dashboard
-   [ ] Set up error notifications/monitoring

## Additional Resources

-   [Stripe Webhooks Documentation](https://docs.stripe.com/webhooks)
-   [Stripe CLI Documentation](https://stripe.com/docs/stripe-cli)
-   [Webhook Security Best Practices](https://stripe.com/docs/webhooks/best-practices)
-   [Testing Webhooks](https://stripe.com/docs/webhooks/test)

## Support

If you encounter issues:

1. Check the server logs for detailed error messages
2. Review the Stripe Dashboard event deliveries
3. Verify all environment variables are set correctly
4. Test with Stripe CLI locally first before deploying to production
