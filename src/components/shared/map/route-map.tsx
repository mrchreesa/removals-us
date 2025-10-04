"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
	iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
	shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface RouteMapProps {
	pickupAddress: string;
	dropoffAddress: string;
	className?: string;
}

interface Coordinates {
	lat: number;
	lng: number;
}

const RouteMap: React.FC<RouteMapProps> = ({ pickupAddress, dropoffAddress, className = "" }) => {
	const [pickupCoords, setPickupCoords] = useState<Coordinates | null>(null);
	const [dropoffCoords, setDropoffCoords] = useState<Coordinates | null>(null);
	const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	// UK center coordinates
	const ukCenter: [number, number] = [54.5, -2.0];

	// Custom icons for pickup and dropoff
	const pickupIcon = new L.Icon({
		iconUrl:
			"data:image/svg+xml;base64," +
			btoa(`
      <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
        <path fill="#10B981" stroke="#fff" stroke-width="2" d="M12.5 0C5.6 0 0 5.6 0 12.5c0 12.5 12.5 28.5 12.5 28.5s12.5-16 12.5-28.5C25 5.6 19.4 0 12.5 0z"/>
        <circle fill="#fff" cx="12.5" cy="12.5" r="6"/>
        <text x="12.5" y="17" text-anchor="middle" fill="#10B981" font-size="8" font-weight="bold">P</text>
      </svg>
    `),
		iconSize: [25, 41],
		iconAnchor: [12, 41],
		popupAnchor: [1, -34],
	});

	const dropoffIcon = new L.Icon({
		iconUrl:
			"data:image/svg+xml;base64," +
			btoa(`
      <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
        <path fill="#EF4444" stroke="#fff" stroke-width="2" d="M12.5 0C5.6 0 0 5.6 0 12.5c0 12.5 12.5 28.5 12.5 28.5s12.5-16 12.5-28.5C25 5.6 19.4 0 12.5 0z"/>
        <circle fill="#fff" cx="12.5" cy="12.5" r="6"/>
        <text x="12.5" y="17" text-anchor="middle" fill="#EF4444" font-size="8" font-weight="bold">D</text>
      </svg>
    `),
		iconSize: [25, 41],
		iconAnchor: [12, 41],
		popupAnchor: [1, -34],
	});

	// Hardcoded coordinates for common locations (for development)
	const getHardcodedCoordinates = (address: string): Coordinates | null => {
		const lowerAddress = address.toLowerCase();

		// Manchester coordinates
		if (lowerAddress.includes("manchester")) {
			return { lat: 53.4808, lng: -2.2426 };
		}

		// London coordinates
		if (lowerAddress.includes("london")) {
			return { lat: 51.5074, lng: -0.1278 };
		}

		// Birmingham coordinates
		if (lowerAddress.includes("birmingham")) {
			return { lat: 52.4862, lng: -1.8904 };
		}

		// Liverpool coordinates
		if (lowerAddress.includes("liverpool")) {
			return { lat: 53.4084, lng: -2.9916 };
		}

		// Leeds coordinates
		if (lowerAddress.includes("leeds")) {
			return { lat: 53.8008, lng: -1.5491 };
		}

		// Bristol coordinates
		if (lowerAddress.includes("bristol")) {
			return { lat: 51.4545, lng: -2.5879 };
		}

		return null;
	};

	// Geocode address to coordinates
	const geocodeAddress = async (address: string): Promise<Coordinates | null> => {
		if (!address.trim()) return null;

		// First try hardcoded coordinates
		const hardcoded = getHardcodedCoordinates(address);
		if (hardcoded) {
			console.log(`Using hardcoded coordinates for: ${address}`, hardcoded);
			return hardcoded;
		}

		try {
			// Using Nominatim (OpenStreetMap) geocoding service
			const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&countrycodes=gb&limit=1`);

			if (!response.ok) throw new Error("Geocoding failed");

			const data = await response.json();
			if (data.length === 0) return null;

			return {
				lat: parseFloat(data[0].lat),
				lng: parseFloat(data[0].lon),
			};
		} catch (error) {
			console.error("Geocoding error:", error);
			return null;
		}
	};

	// Get route between two points
	const getRoute = async (pickup: Coordinates, dropoff: Coordinates): Promise<[number, number][]> => {
		try {
			// Using OpenRouteService for routing (you can also use other services)
			// For demo purposes, we'll create a simple straight line route
			// In production, you'd want to use a proper routing service

			// Simple interpolation between points for demonstration
			const steps = 20;
			const route: [number, number][] = [];

			for (let i = 0; i <= steps; i++) {
				const ratio = i / steps;
				const lat = pickup.lat + (dropoff.lat - pickup.lat) * ratio;
				const lng = pickup.lng + (dropoff.lng - pickup.lng) * ratio;
				route.push([lat, lng]);
			}

			return route;
		} catch (error) {
			console.error("Routing error:", error);
			return [];
		}
	};

	// Effect to geocode addresses and get route
	useEffect(() => {
		const updateMap = async () => {
			if (!pickupAddress.trim() || !dropoffAddress.trim()) {
				setPickupCoords(null);
				setDropoffCoords(null);
				setRouteCoords([]);
				return;
			}

			setLoading(true);
			setError(null);

			try {
				const [pickup, dropoff] = await Promise.all([geocodeAddress(pickupAddress), geocodeAddress(dropoffAddress)]);

				setPickupCoords(pickup);
				setDropoffCoords(dropoff);

				if (pickup && dropoff) {
					const route = await getRoute(pickup, dropoff);
					setRouteCoords(route);
				} else {
					setRouteCoords([]);
				}
			} catch (err) {
				setError("Failed to load map data");
			} finally {
				setLoading(false);
			}
		};

		updateMap();
	}, [pickupAddress, dropoffAddress]);

	// Calculate bounds to fit both markers
	const getBounds = (): [[number, number], [number, number]] | null => {
		if (!pickupCoords || !dropoffCoords) return null;

		const minLat = Math.min(pickupCoords.lat, dropoffCoords.lat) - 0.01;
		const maxLat = Math.max(pickupCoords.lat, dropoffCoords.lat) + 0.01;
		const minLng = Math.min(pickupCoords.lng, dropoffCoords.lng) - 0.01;
		const maxLng = Math.max(pickupCoords.lng, dropoffCoords.lng) + 0.01;

		return [
			[minLat, minLng],
			[maxLat, maxLng],
		];
	};

	const bounds = getBounds();

	return (
		<div className={`relative ${className}`}>
			{loading && (
				<div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-xl">
					<div className="flex items-center gap-2 text-blue-600">
						<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
						<span className="font-medium">Loading map...</span>
					</div>
				</div>
			)}

			{error && (
				<div className="absolute inset-0 bg-red-50 flex items-center justify-center z-10 rounded-xl">
					<div className="text-red-600 text-center">
						<p className="font-medium">Map Error</p>
						<p className="text-sm">{error}</p>
					</div>
				</div>
			)}

			<MapContainer center={bounds ? [(bounds[0][0] + bounds[1][0]) / 2, (bounds[0][1] + bounds[1][1]) / 2] : ukCenter} zoom={bounds ? undefined : 6} bounds={bounds || undefined} className="h-full w-full rounded-xl" style={{ minHeight: "400px" }}>
				<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />

				{pickupCoords && (
					<Marker position={[pickupCoords.lat, pickupCoords.lng]} icon={pickupIcon}>
						<Popup>
							<div className="text-center">
								<strong className="text-green-600">Pickup Location</strong>
								<p className="text-sm mt-1">{pickupAddress}</p>
							</div>
						</Popup>
					</Marker>
				)}

				{dropoffCoords && (
					<Marker position={[dropoffCoords.lat, dropoffCoords.lng]} icon={dropoffIcon}>
						<Popup>
							<div className="text-center">
								<strong className="text-red-600">Dropoff Location</strong>
								<p className="text-sm mt-1">{dropoffAddress}</p>
							</div>
						</Popup>
					</Marker>
				)}

				{routeCoords.length > 0 && <Polyline positions={routeCoords} color="#3B82F6" weight={4} opacity={0.8} />}
			</MapContainer>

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

export default RouteMap;
