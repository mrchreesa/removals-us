# Google Maps Integration with Distance-Based Pricing

## Overview

This document describes the integration of Google Maps JavaScript API to replace the previous Leaflet-based map implementation and add distance-based pricing calculations for the courier service.

## Changes Made

### 1. Environment Configuration

-   Updated `.env.local` to use `NEXT_PUBLIC_MAPS_API_KEY` instead of `MAPS_API_KEY`
-   This allows the API key to be accessible in client-side components

**Environment Variable:**

```
NEXT_PUBLIC_MAPS_API_KEY=AIzaSyARJug5raKtSKYV72WSaC1sqL9LazR-0tM
```

### 2. Dependencies Updated

**Installed:**

-   `@googlemaps/react-wrapper` - React wrapper for Google Maps
-   `@types/google.maps` - TypeScript definitions for Google Maps API

**Removed:**

-   `leaflet` - OpenStreetMap library
-   `react-leaflet` - React wrapper for Leaflet
-   `@types/leaflet` - TypeScript definitions for Leaflet

### 3. LocationContext Enhanced

**File:** `src/contexts/LocationContext.tsx`

**Added State:**

```typescript
interface LocationState {
	pickupAddress: string;
	dropoffAddress: string;
	pickupFloor?: string;
	dropoffFloor?: string;
	routeDistance?: number; // Distance in miles
	routeDuration?: number; // Duration in minutes
}
```

**New Function:**

```typescript
setRouteDistance(distance: number, duration: number): void
```

This function is called automatically when the map calculates a route.

### 4. Map Component Rewritten

**File:** `src/components/shared/map/route-map.tsx`

**Key Features:**

-   Uses Google Maps JavaScript API instead of Leaflet
-   Automatically calculates driving route between pickup and dropoff addresses
-   Stores route distance and duration in LocationContext
-   Shows visual route on the map with custom styling
-   Handles geocoding of addresses to coordinates
-   UK-focused with region bias for better address resolution

**API Used:**

-   Google Maps DirectionsService - for route calculation
-   Google Maps DirectionsRenderer - for displaying the route
-   Google Maps Map - for the interactive map

### 5. Distance-Based Pricing Logic

**File:** `src/components/shared/form/courier-service-form.tsx`

**New Function:**

```typescript
const calculateDistanceCharge = (): number => {
	const distance = locationState.routeDistance || 0;
	if (distance === 0) return 0;

	// Pricing structure:
	// £2.50 per mile for the first 10 miles
	// £2.00 per mile for 10-50 miles
	// £1.50 per mile for 50+ miles
	let charge = 0;

	if (distance <= 10) {
		charge = distance * 2.5;
	} else if (distance <= 50) {
		charge = 10 * 2.5 + (distance - 10) * 2.0;
	} else {
		charge = 10 * 2.5 + 40 * 2.0 + (distance - 50) * 1.5;
	}

	return charge;
};
```

**Updated Function:**

```typescript
const calculateSubtotal = (): number => {
	// Calculate base subtotal from items
	const baseSubtotal = selectedItems.reduce((total, item) => {
		const price = getItemPrice(item.item);
		return total + price * item.quantity;
	}, 0);

	// Calculate floor charges
	const pickupFloorCharge = (baseSubtotal * pickupFloorPercentage) / 100;
	const deliveryFloorCharge = (baseSubtotal * deliveryFloorPercentage) / 100;

	// Calculate distance charge
	const distanceCharge = calculateDistanceCharge();

	// Return total with all charges
	return baseSubtotal + pickupFloorCharge + deliveryFloorCharge + distanceCharge;
};
```

### 6. UI Updates

**Route Information Display:**

-   Shows distance in miles
-   Shows estimated travel time in minutes
-   Displays below the map in the Route Preview section

**Pricing Breakdown:**

-   Distance charge is shown separately in the pricing sidebar
-   Format: "Distance (X mi) - £Y.YY"
-   Updated pricing note: "Final price includes items, distance, and floor charges"

## How It Works

1. **User enters addresses**: Pickup and dropoff addresses are entered in Step 2
2. **Map loads**: Google Maps component initializes
3. **Route calculation**: Google Maps Directions API calculates the driving route
4. **Distance extraction**: Route distance (in miles) and duration (in minutes) are extracted
5. **State update**: Distance and duration are stored in LocationContext via `setRouteDistance()`
6. **Price calculation**: The distance charge is automatically calculated using the tiered pricing structure
7. **Display**: Distance info appears below the map and in the pricing breakdown

## Accessing Distance Data

### In any component using LocationContext:

```typescript
import { useLocationContext } from "@/contexts/LocationContext";

function YourComponent() {
	const { locationState } = useLocationContext();

	// Access the route distance
	const distance = locationState.routeDistance; // in miles
	const duration = locationState.routeDuration; // in minutes

	// Use in your logic
	if (distance && distance > 0) {
		console.log(`Route is ${distance} miles, estimated ${duration} minutes`);
	}
}
```

### Setting distance manually (if needed):

```typescript
const { setRouteDistance } = useLocationContext();

// Set distance to 25 miles, duration to 45 minutes
setRouteDistance(25, 45);
```

## Customizing the Pricing

To modify the distance-based pricing structure, edit the `calculateDistanceCharge()` function in `courier-service-form.tsx`:

```typescript
// Example: Change to flat rate of £2 per mile
const calculateDistanceCharge = (): number => {
	const distance = locationState.routeDistance || 0;
	return distance * 2.0;
};
```

Or use a different tiered structure:

```typescript
// Example: Different tiers
const calculateDistanceCharge = (): number => {
	const distance = locationState.routeDistance || 0;
	if (distance === 0) return 0;

	if (distance <= 5) {
		return distance * 3.0; // £3 per mile for first 5 miles
	} else if (distance <= 20) {
		return 5 * 3.0 + (distance - 5) * 2.5;
	} else {
		return 5 * 3.0 + 15 * 2.5 + (distance - 20) * 2.0;
	}
};
```

## Testing

1. Start the development server:

    ```bash
    npm run dev
    ```

2. Navigate to the courier service page
3. Add some items in Step 1
4. Enter pickup and dropoff addresses in Step 2
5. Wait for the route to calculate
6. Check that:
    - The map shows the route between the two addresses
    - Distance and duration appear below the map
    - The pricing sidebar shows the distance charge
    - The subtotal includes the distance charge

## Troubleshooting

### Map not loading

-   Check that `NEXT_PUBLIC_MAPS_API_KEY` is set in `.env.local`
-   Verify the API key has the following APIs enabled in Google Cloud Console:
    -   Maps JavaScript API
    -   Directions API
    -   Geocoding API
    -   Places API

### Route not calculating

-   Ensure both pickup and dropoff addresses are valid UK addresses
-   Check browser console for any API errors
-   Verify the API key has sufficient quota

### Distance not showing in price

-   Check that `locationState.routeDistance` is being set
-   Verify the route calculation completed successfully
-   Check browser console for errors

## Future Enhancements

Potential improvements:

1. Add option to choose different route types (fastest, shortest, avoid tolls)
2. Show multiple route options with different prices
3. Add real-time traffic data for more accurate duration estimates
4. Save calculated routes to reduce API calls
5. Add waypoints for multi-stop deliveries
6. Integrate with backend to store route data with bookings
