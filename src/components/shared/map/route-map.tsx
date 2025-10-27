"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Wrapper } from "@googlemaps/react-wrapper";
import { useLocationContext } from "@/contexts/LocationContext";

interface RouteMapProps {
	pickupAddress: string;
	dropoffAddress: string;
	className?: string;
}

interface CachedRouteData {
	pickupAddress: string;
	dropoffAddress: string;
	distance: number;
	duration: number;
	// Don't store the full directionsResult - only store what we need
	// The full result contains Google Maps objects that can't be serialized
}

const ROUTE_CACHE_KEY = "removals.routeCache";

// Simple debounce utility
function useDebounce<T>(value: T, delay: number): T {
	const [debouncedValue, setDebouncedValue] = useState<T>(value);

	useEffect(() => {
		const handler = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);

		return () => {
			clearTimeout(handler);
		};
	}, [value, delay]);

	return debouncedValue;
}

const GoogleMap: React.FC<RouteMapProps> = ({ pickupAddress, dropoffAddress, className = "" }) => {
	const mapRef = useRef<HTMLDivElement>(null);
	const googleMapRef = useRef<google.maps.Map | null>(null);
	const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
	const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null);
	const abortControllerRef = useRef<AbortController | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const { setRouteDistance } = useLocationContext();

	// Debounce addresses to prevent API calls on every keystroke
	// Wait 1 second after user stops typing before making API call
	const debouncedPickupAddress = useDebounce(pickupAddress, 1000);
	const debouncedDropoffAddress = useDebounce(dropoffAddress, 1000);

	// Load cached route from localStorage
	const loadCachedRoute = useCallback((pickup: string, dropoff: string): CachedRouteData | null => {
		try {
			const cached = localStorage.getItem(ROUTE_CACHE_KEY);
			if (cached) {
				const parsedCache = JSON.parse(cached) as CachedRouteData;
				// Only return cache if addresses match exactly
				if (parsedCache.pickupAddress === pickup && parsedCache.dropoffAddress === dropoff) {
					console.log("✅ Using cached route data");
					return parsedCache;
				}
			}
		} catch (e) {
			console.error("Failed to load cached route:", e);
		}
		return null;
	}, []);

	// Save route to cache (without Google Maps objects)
	const saveCachedRoute = useCallback((pickup: string, dropoff: string, distance: number, duration: number) => {
		try {
			const cacheData: CachedRouteData = {
				pickupAddress: pickup,
				dropoffAddress: dropoff,
				distance,
				duration,
			};
			localStorage.setItem(ROUTE_CACHE_KEY, JSON.stringify(cacheData));
			console.log("💾 Route cached successfully");
		} catch (e) {
			console.error("Failed to cache route:", e);
		}
	}, []);

	// Initialize the map
	useEffect(() => {
		if (!mapRef.current || googleMapRef.current) return;

		// UK center coordinates
		const ukCenter = { lat: 54.5, lng: -2.0 };

		googleMapRef.current = new google.maps.Map(mapRef.current, {
			center: ukCenter,
			zoom: 6,
			mapTypeControl: true,
			streetViewControl: false,
			fullscreenControl: true,
			zoomControl: true,
		});

		directionsRendererRef.current = new google.maps.DirectionsRenderer({
			map: googleMapRef.current,
			suppressMarkers: false,
			polylineOptions: {
				strokeColor: "#3B82F6",
				strokeWeight: 5,
				strokeOpacity: 0.8,
			},
		});

		directionsServiceRef.current = new google.maps.DirectionsService();
	}, []);

	// Calculate and display route
	useEffect(() => {
		if (!googleMapRef.current || !directionsRendererRef.current || !directionsServiceRef.current) return;

		// Clear route if addresses are empty
		if (!debouncedPickupAddress.trim() || !debouncedDropoffAddress.trim()) {
			directionsRendererRef.current.setDirections({ routes: [] } as any);
			setRouteDistance(0, 0);
			setError(null);
			return;
		}

		// Cancel any pending request
		if (abortControllerRef.current) {
			abortControllerRef.current.abort();
			console.log("🚫 Cancelled previous route request");
		}

		// Check cache first (addresses are already debounced, so this is safe)
		const cachedRoute = loadCachedRoute(debouncedPickupAddress, debouncedDropoffAddress);
		if (cachedRoute) {
			// Load cached data for instant pricing
			setRouteDistance(cachedRoute.distance, cachedRoute.duration);
			console.log("⚡ Using cached data for pricing");
			// DON'T return - let it continue to draw the route
		}

		const calculateRoute = async () => {
			setLoading(true);
			setError(null);

			// Create abort controller for this request
			abortControllerRef.current = new AbortController();
			const currentAbortController = abortControllerRef.current;

			console.log("🗺️ Calculating route:", {
				from: debouncedPickupAddress,
				to: debouncedDropoffAddress,
			});

			try {
				const request: google.maps.DirectionsRequest = {
					origin: debouncedPickupAddress,
					destination: debouncedDropoffAddress,
					travelMode: google.maps.TravelMode.DRIVING,
					region: "GB", // Bias to UK
				};

				directionsServiceRef.current!.route(request, (result, status) => {
					// Check if this request was aborted
					if (currentAbortController.signal.aborted) {
						console.log("⚠️ Request was aborted");
						return;
					}

					if (status === google.maps.DirectionsStatus.OK && result) {
						directionsRendererRef.current?.setDirections(result);

						// Extract distance and duration
						const route = result.routes[0];
						if (route && route.legs && route.legs.length > 0) {
							const leg = route.legs[0];
							const distanceInMeters = leg.distance?.value || 0;
							const durationInSeconds = leg.duration?.value || 0;

							// Convert to miles and minutes
							const distanceInMiles = distanceInMeters * 0.000621371;
							const durationInMinutes = durationInSeconds / 60;

							const distance = parseFloat(distanceInMiles.toFixed(2));
							const duration = parseFloat(durationInMinutes.toFixed(0));

							// Store in context for payment logic
							setRouteDistance(distance, duration);

							// Cache the route data (without Google Maps objects)
							saveCachedRoute(debouncedPickupAddress, debouncedDropoffAddress, distance, duration);

							console.log("✅ Route calculated:", { distance, duration });
						}
						setError(null);
					} else if (status === google.maps.DirectionsStatus.ZERO_RESULTS) {
						setError("No route found between these addresses.");
						console.error("No route found");
					} else if (status === google.maps.DirectionsStatus.OVER_QUERY_LIMIT) {
						setError("Too many requests. Please wait a moment.");
						console.error("API quota exceeded");
					} else {
						setError("Could not calculate route. Please check the addresses.");
						console.error("Directions request failed:", status);
					}
					setLoading(false);
				});
			} catch (err) {
				if (!currentAbortController.signal.aborted) {
					setError("Failed to load route");
					console.error("Route calculation error:", err);
					setLoading(false);
				}
			}
		};

		calculateRoute();

		// Cleanup function
		return () => {
			if (abortControllerRef.current) {
				abortControllerRef.current.abort();
			}
		};
		// CRITICAL FIX: Removed cachedRoute from dependencies to prevent infinite loop
		// Only depend on the debounced addresses and the callback functions
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [debouncedPickupAddress, debouncedDropoffAddress]);

	return (
		<div className={`relative ${className}`}>
			{loading && (
				<div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-xl">
					<div className="flex items-center gap-2 text-blue-600">
						<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
						<span className="font-medium">Calculating route...</span>
					</div>
				</div>
			)}

			{error && (
				<div className="absolute inset-0 bg-red-50 flex items-center justify-center z-10 rounded-xl">
					<div className="text-red-600 text-center">
						<p className="font-medium">Route Error</p>
						<p className="text-sm">{error}</p>
					</div>
				</div>
			)}

			<div ref={mapRef} className="h-full w-full rounded-xl" style={{ minHeight: "400px" }} />

			{!debouncedPickupAddress.trim() || !debouncedDropoffAddress.trim() ? (
				<div className="absolute inset-0 bg-gray-50 bg-opacity-90 flex items-center justify-center rounded-xl">
					<div className="text-center text-gray-600">
						<div className="text-4xl mb-3">🗺️</div>
						<p className="font-medium">Enter pickup and dropoff addresses</p>
						<p className="text-sm">to see the route on the map</p>
					</div>
				</div>
			) : null}
		</div>
	);
};

const RouteMap: React.FC<RouteMapProps> = (props) => {
	const apiKey = process.env.NEXT_PUBLIC_MAPS_API_KEY || process.env.MAPS_API_KEY || "";

	if (!apiKey) {
		return (
			<div className="h-full w-full bg-red-50 rounded-xl flex items-center justify-center" style={{ minHeight: "400px" }}>
				<div className="text-red-600 text-center">
					<p className="font-medium">Configuration Error</p>
					<p className="text-sm">Google Maps API key is not configured</p>
				</div>
			</div>
		);
	}

	return (
		<Wrapper apiKey={apiKey} libraries={["places", "geometry"]}>
			<GoogleMap {...props} />
		</Wrapper>
	);
};

export default RouteMap;
