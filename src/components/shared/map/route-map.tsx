"use client";

import React, { useEffect, useRef, useState } from "react";
import { Wrapper } from "@googlemaps/react-wrapper";
import { useLocationContext } from "@/contexts/LocationContext";

interface RouteMapProps {
	pickupAddress: string;
	dropoffAddress: string;
	className?: string;
}

const GoogleMap: React.FC<RouteMapProps> = ({ pickupAddress, dropoffAddress, className = "" }) => {
	const mapRef = useRef<HTMLDivElement>(null);
	const googleMapRef = useRef<google.maps.Map | null>(null);
	const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const { setRouteDistance } = useLocationContext();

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
	}, []);

	// Calculate and display route
	useEffect(() => {
		if (!googleMapRef.current || !directionsRendererRef.current) return;
		if (!pickupAddress.trim() || !dropoffAddress.trim()) {
			// Clear route if addresses are empty
			directionsRendererRef.current.setDirections({ routes: [] } as any);
			setRouteDistance(0, 0);
			return;
		}

		const calculateRoute = async () => {
			setLoading(true);
			setError(null);

			try {
				const directionsService = new google.maps.DirectionsService();

				const request: google.maps.DirectionsRequest = {
					origin: pickupAddress,
					destination: dropoffAddress,
					travelMode: google.maps.TravelMode.DRIVING,
					region: "GB", // Bias to UK
				};

				directionsService.route(request, (result, status) => {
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

							console.log(`Route distance: ${distanceInMiles.toFixed(2)} miles`);
							console.log(`Route duration: ${durationInMinutes.toFixed(0)} minutes`);

							// Store in context for payment logic
							setRouteDistance(parseFloat(distanceInMiles.toFixed(2)), parseFloat(durationInMinutes.toFixed(0)));
						}
					} else {
						setError("Could not calculate route. Please check the addresses.");
						console.error("Directions request failed:", status);
					}
					setLoading(false);
				});
			} catch (err) {
				setError("Failed to load route");
				console.error("Route calculation error:", err);
				setLoading(false);
			}
		};

		calculateRoute();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [pickupAddress, dropoffAddress]);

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

			{!pickupAddress.trim() || !dropoffAddress.trim() ? (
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
