# Stripe Webhook Setup Guide

This guide explains how to set up Stripe webhooks to automatically update booking payment status after checkout.

## 📋 Overview

When a customer completes payment through Stripe Checkout, Stripe will send webhook events to your application. The webhook handler automatically updates the booking status in Strapi.

## 🔧 Setup Instructions

### 1. Get Your Stripe Webhook Secret

#### For Testing (Local Development)

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli

    ```bash
    brew install stripe/stripe-cli/stripe
    ```

2. Login to Stripe:

    ```bash
    stripe login
    ```

3. Forward webhooks to your local server:

    ```bash
    stripe listen --forward-to http://localhost:3001/api/webhooks/stripe
    ```

4. Copy the webhook signing secret (starts with `whsec_`):
    ```
    Your webhook signing secret is whsec_xxxxxxxxxxxxx
    ```

#### For Production

1. Go to Stripe Dashboard: https://dashboard.stripe.com/webhooks
2. Click "Add endpoint"
3. Enter your webhook URL: `https://yourdomain.com/api/webhooks/stripe`
4. Select events to listen for:
    - `checkout.session.completed`
    - `checkout.session.expired`
    - `charge.refunded` (optional)
5. Click "Add endpoint"
6. Copy the "Signing secret" from the webhook details page

### 2. Add Environment Variables

Add these to your `.env.local` file (for development) or your hosting environment variables (for production):

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx  # or sk_live_ for production
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx

# Strapi Configuration (should already exist)
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337  # or your production URL
STRAPI_API_TOKEN=your_strapi_api_token
```

### 3. Restart Your Next.js Server

```bash
npm run dev
```

## 🎯 How It Works

### Payment Flow

1. **Customer submits booking form** → Booking created in Strapi with status "pending"
2. **Booking service returns booking ID** → ID is stored in metadata
3. **Stripe checkout session created** → Customer redirected to Stripe
4. **Customer completes payment** → Stripe processes payment
5. **Stripe sends webhook event** → `checkout.session.completed`
6. **Webhook handler receives event** → Verifies signature
7. **Handler updates Strapi** → Sets payment status to "paid" and booking status to "confirmed"

### Webhook Events Handled

| Event                        | Action                                    |
| ---------------------------- | ----------------------------------------- |
| `checkout.session.completed` | Updates booking to "paid" and "confirmed" |
| `checkout.session.expired`   | Updates booking to "failed"               |
| `charge.refunded`            | (Future) Can update to "refunded"         |

## 🧪 Testing Webhooks

### Local Testing with Stripe CLI

1. Start your Next.js dev server:

    ```bash
    npm run dev
    ```

2. In another terminal, start the Stripe CLI listener:

    ```bash
    stripe listen --forward-to http://localhost:3001/api/webhooks/stripe
    ```

3. Trigger a test webhook:

    ```bash
    stripe trigger checkout.session.completed
    ```

4. Check your terminal logs to see the webhook being processed

### Testing with Real Payments

1. Use Stripe test mode with test card: `4242 4242 4242 4242`
2. Complete a booking and payment
3. Check the Strapi admin panel to verify the booking status updated to "confirmed"
4. Check payment status is "paid"

## 🔍 Webhook Endpoint Details

**URL:** `/api/webhooks/stripe`  
**Method:** POST  
**Location:** `experia/src/app/api/webhooks/stripe/route.ts`

### Security

-   Webhook signature verification is **required**
-   Uses `STRIPE_WEBHOOK_SECRET` to verify requests are from Stripe
-   Rejects requests with invalid signatures

### Metadata Used

The webhook handler extracts these values from the checkout session metadata:

```typescript
{
  service: "courier" | "home-removals",
  bookingId: "123",  // The Strapi booking ID
  pickupLocation: "Address",
  deliveryLocation: "Address"
}
```

## 🐛 Troubleshooting

### Webhook Not Receiving Events

1. **Check environment variables are set:**

    ```bash
    echo $STRIPE_SECRET_KEY
    echo $STRIPE_WEBHOOK_SECRET
    ```

2. **Verify webhook endpoint is accessible:**

    ```bash
    curl -X POST http://localhost:3001/api/webhooks/stripe
    ```

3. **Check Stripe CLI is forwarding:**
    ```bash
    stripe listen --forward-to http://localhost:3001/api/webhooks/stripe --print-json
    ```

### Signature Verification Failing

-   Make sure you're using the correct webhook secret for the environment (test vs. production)
-   Each webhook endpoint has its own secret
-   Local testing requires using Stripe CLI's secret (starts with `whsec_`)

### Booking Not Updating

1. **Check the logs:**

    - Look for webhook event logs in your Next.js terminal
    - Check for Strapi API errors
    - Look for the booking ID being logged: `📝 Attempting to update booking ID: X`
    - Check the Strapi API URL being called

2. **Verify bookingId is in metadata:**

    ```typescript
    // Should see this in checkout creation logs
    metadata: {
    	bookingId: "123";
    }
    ```

3. **Common issue - Booking ID format:**

    If you see "Not Found" error, the booking ID might be coming through as a nested object ID. Check the logs for `Session metadata:` - the bookingId should match the actual Strapi booking ID.

    **Solution:** Make sure when creating the booking, you extract the correct ID:

    ```typescript
    // In your form submission
    const result = await strapiBookingService.createCourierBooking(...);
    if (result.success) {
        const bookingId = result.data.id; // Make sure this is the number/string ID
        // Pass to checkout metadata
    }
    ```

4. **Check Strapi API token permissions:**
    - Token needs update permissions on bookings
    - Verify `STRAPI_API_TOKEN` is correct
    - Test the token manually:
        ```bash
        curl -X PUT http://localhost:1337/api/bookings/1/payment-status \
          -H "Authorization: Bearer YOUR_TOKEN" \
          -H "Content-Type: application/json" \
          -d '{"paymentStatus":"paid","stripeSessionId":"test"}'
        ```

### Common Error Messages

| Error                          | Solution                                                    |
| ------------------------------ | ----------------------------------------------------------- |
| "No signature"                 | Stripe-Signature header missing - not a real Stripe webhook |
| "Webhook Error: ..."           | Signature verification failed - check your webhook secret   |
| "Strapi configuration missing" | Add NEXT_PUBLIC_STRAPI_URL and STRAPI_API_TOKEN to env      |
| "Failed to update booking"     | Check Strapi API token has correct permissions              |

## 📝 Backend Changes Made

### Files Modified/Created

1. **`experia/src/app/api/webhooks/stripe/route.ts`** (NEW)

    - Webhook handler endpoint
    - Signature verification
    - Event processing
    - Strapi integration

2. **`removals-backend/src/api/booking/controllers/booking.ts`** (UPDATED)

    - Enhanced `updatePaymentStatus` method
    - Now accepts optional `status` field
    - Better TypeScript typing

3. **`removals-backend/src/api/booking/routes/custom-booking.ts`** (EXISTING)
    - Already had the payment status update route
    - No changes needed

## 🚀 Production Deployment

1. **Add webhook endpoint in Stripe Dashboard**
2. **Copy production webhook secret**
3. **Add to environment variables in hosting platform:**

    - Vercel: Settings → Environment Variables
    - Netlify: Site settings → Environment variables
    - Other: Follow platform's documentation

4. **Test with a real payment in test mode**
5. **Switch to live mode when ready**

## 📊 Monitoring

### Check Webhook Status in Stripe

1. Go to Stripe Dashboard → Webhooks
2. Click on your webhook endpoint
3. View recent webhook attempts
4. Check for failed attempts
5. Review error messages if any

### Application Logs

Look for these log messages:

```
✅ Checkout session completed: cs_test_xxxxx
✅ Updated booking 123 to paid status
📨 Stripe webhook received: checkout.session.completed
```

## 🔐 Security Best Practices

1. ✅ **Always verify webhook signatures** - Already implemented
2. ✅ **Use environment variables** - Never commit secrets
3. ✅ **Use HTTPS in production** - Stripe requires it
4. ✅ **Validate event data** - Check bookingId exists before updating
5. ✅ **Use idempotent operations** - Multiple webhook calls won't cause issues

## 📚 Additional Resources

-   [Stripe Webhooks Documentation](https://stripe.com/docs/webhooks)
-   [Stripe CLI Documentation](https://stripe.com/docs/stripe-cli)
-   [Testing Webhooks](https://stripe.com/docs/webhooks/test)
-   [Webhook Best Practices](https://stripe.com/docs/webhooks/best-practices)
