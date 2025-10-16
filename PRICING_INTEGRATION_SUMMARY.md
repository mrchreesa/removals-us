# 💰 Pricing Integration Summary

## What I've Created for You

I've set up a complete Google Sheets integration system for your moving items pricing. Here's what's ready to use:

### 📁 New Files Created

1. **`/src/services/google-sheets.service.ts`**

    - Core service to fetch data from Google Sheets
    - Supports both public sheets and API key authentication
    - Parses CSV and API responses to JSON

2. **`/src/hooks/useMovingItemsPrices.ts`**

    - React hook for client-side components
    - Provides `prices`, `loading`, `error` states
    - Helper functions: `getPriceByName()`, `getItemsByCategory()`

3. **`/src/services/pricing.service.ts`**

    - Server-side pricing utilities
    - Built-in caching (5-minute cache)
    - Advanced calculations with distance/floor modifiers

4. **`/src/components/sections/moving-items-with-prices.tsx`**

    - Beautiful UI component showing all items with prices
    - Merges your existing categories with Google Sheets prices
    - Responsive grid layout with category cards

5. **`/src/app/pricing-example/page.tsx`**

    - Test page to verify your integration
    - Visit: `http://localhost:3000/pricing-example`
    - Shows connection status and raw data

6. **`GOOGLE_SHEETS_SETUP.md`**
    - Complete setup guide with examples
    - Troubleshooting tips
    - Security best practices

---

## 🚀 Quick Start (3 Steps)

### Step 1: Prepare Your Google Sheet

Create a Google Sheet with this structure:

| id  | name           | category    | price |
| --- | -------------- | ----------- | ----- |
| 1   | 2-Seater Sofa  | Living room | 50    |
| 2   | 3-Seater Sofa  | Living room | 75    |
| 3   | Fridge Freezer | Kitchen     | 100   |

### Step 2: Configure

1. Make your sheet **public** (Share → Anyone with link)
2. Copy the **Sheet ID** from URL
3. Create `.env.local` file:

```bash
NEXT_PUBLIC_MOVING_ITEMS_SHEET_ID=your-sheet-id-here
```

### Step 3: Test

```bash
npm run dev
```

Visit: `http://localhost:3000/pricing-example`

---

## 🎯 How to Use

### Option A: Client Component (React Hook)

```tsx
"use client";
import { useMovingItemsPrices } from "@/hooks/useMovingItemsPrices";

export default function MyComponent() {
	const { prices, loading, getPriceByName } = useMovingItemsPrices();

	if (loading) return <div>Loading...</div>;

	const sofaPrice = getPriceByName("2-Seater Sofa");

	return <div>Sofa: £{sofaPrice}</div>;
}
```

### Option B: Server Component

```tsx
import { PricingService } from "@/services/pricing.service";

export default async function MyServerComponent() {
	const prices = await PricingService.getAllPrices();

	return (
		<div>
			{prices.map((item) => (
				<div key={item.id}>
					{item.name}: £{item.price}
				</div>
			))}
		</div>
	);
}
```

### Option C: API Route

```tsx
// app/api/calculate/route.ts
import { PricingService } from "@/services/pricing.service";

export async function POST(request: Request) {
	const { items } = await request.json();
	const total = await PricingService.calculateTotalPrice(items);
	return Response.json({ total });
}
```

---

## 📊 Recommended Google Sheet Columns

### Basic Setup (Minimum)

-   `id` - Unique identifier
-   `name` - Item name (must match your moving-items-seed.tsx)
-   `category` - Category name
-   `price` - Fixed price

### Advanced Setup (Recommended)

-   `id` - Unique identifier
-   `name` - Item name
-   `category` - Category name
-   `basePrice` - Base price
-   `pricePerKm` - Additional cost per kilometer
-   `pricePerFloor` - Additional cost per floor level
-   `description` - Optional notes

---

## 🔄 Update Your Existing Components

### Example: Update Your Booking Form

```tsx
// In your courier-service-form.tsx or similar
import { useMovingItemsPrices } from "@/hooks/useMovingItemsPrices";

export default function BookingForm() {
	const { getPriceByName } = useMovingItemsPrices();
	const [selectedItems, setSelectedItems] = useState<string[]>([]);

	const totalPrice = selectedItems.reduce((sum, item) => {
		return sum + (getPriceByName(item) || 0);
	}, 0);

	return (
		<div>
			{/* Your existing form */}
			<p>Estimated Total: £{totalPrice}</p>
		</div>
	);
}
```

---

## 🎨 Pre-Built Component

Use the ready-made component anywhere:

```tsx
import MovingItemsWithPrices from "@/components/sections/moving-items-with-prices";

export default function PricingPage() {
	return <MovingItemsWithPrices />;
}
```

---

## 🔐 Security Options

### Option 1: Public Sheet (Easiest)

✅ No API key needed ✅ Simple setup ⚠️ Anyone can view the sheet

### Option 2: Private Sheet with API Key (Recommended)

✅ Sheet stays private ✅ More secure 📝 Requires Google Cloud setup

To use API key, add to `.env.local`:

```bash
NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY=your-api-key
```

See `GOOGLE_SHEETS_SETUP.md` for full instructions.

---

## 🔧 Advanced Features

### Calculate Dynamic Pricing

```tsx
import { PricingService } from '@/services/pricing.service';

// Server-side
const price = await PricingService.calculateDynamicPrice(
  '2-Seater Sofa',
  distance: 10,  // 10 km
  floorLevel: 3  // 3rd floor
);
// Returns: basePrice + (pricePerKm * 10) + (pricePerFloor * 3)
```

### Get Categories

```tsx
const categories = await PricingService.getPricingCategories();
// Returns: [{ category: 'Living room', itemCount: 10 }, ...]
```

### Clear Cache

```tsx
PricingService.clearCache(); // Force refresh on next request
```

---

## ✅ Testing Checklist

-   [ ] Created Google Sheet with proper columns
-   [ ] Made sheet public OR set up API key
-   [ ] Created `.env.local` with Sheet ID
-   [ ] Restarted dev server
-   [ ] Visited `/pricing-example` page
-   [ ] Verified data loads correctly
-   [ ] Checked browser console for errors

---

## 🐛 Common Issues

### Issue: "Google Sheet ID not configured"

**Fix:** Create `.env.local` with `NEXT_PUBLIC_MOVING_ITEMS_SHEET_ID`

### Issue: "Failed to fetch sheet"

**Fix:** Make sure sheet is publicly accessible

### Issue: Prices not showing

**Fix:** Ensure item names in Google Sheet match exactly with your moving-items-seed.tsx

### Issue: Changes not reflecting

**Fix:** Restart dev server after editing `.env.local`

---

## 📚 Where to Learn More

-   **Full Setup Guide:** `GOOGLE_SHEETS_SETUP.md`
-   **Test Page:** `/pricing-example`
-   **Service Code:** `/src/services/google-sheets.service.ts`
-   **Hook Code:** `/src/hooks/useMovingItemsPrices.ts`
-   **Example Component:** `/src/components/sections/moving-items-with-prices.tsx`

---

## 🎯 Next Steps

1. ✅ Create your Google Sheet
2. ✅ Configure `.env.local`
3. ✅ Test at `/pricing-example`
4. ✅ Integrate into your existing pages
5. ✅ Customize styling to match your brand

---

## 💡 Pro Tips

-   **Caching:** Prices are cached for 5 minutes server-side
-   **Real-time:** Updates appear on page reload
-   **Validation:** Names must match exactly between sheet and code
-   **Formatting:** Numbers are auto-detected and parsed
-   **Categories:** Use same category names as in moving-items-seed.tsx

---

**Need help?** All the code includes detailed comments and examples. Check the setup guide for troubleshooting! 🚀
