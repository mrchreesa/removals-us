"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface LocationState {
	pickupAddress: string;
	dropoffAddress: string;
	pickupFloor?: string;
	dropoffFloor?: string;
	routeDistance?: number; // Distance in miles
	routeDuration?: number; // Duration in minutes
}

interface LocationContextType {
	locationState: LocationState;
	setPickupAddress: (address: string) => void;
	setDropoffAddress: (address: string) => void;
	setPickupFloor: (floor: string) => void;
	setDropoffFloor: (floor: string) => void;
	setRouteDistance: (distance: number, duration: number) => void;
	clearLocations: () => void;
	hasLocations: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const useLocationContext = () => {
	const context = useContext(LocationContext);
	if (!context) {
		throw new Error("useLocationContext must be used within a LocationProvider");
	}
	return context;
};

interface LocationProviderProps {
	children: ReactNode;
}

export const LocationProvider: React.FC<LocationProviderProps> = ({ children }) => {
	// CRITICAL FIX: Changed default addresses to empty strings
	// This prevents automatic API calls on page load during development
	// The previous default of "Manchester" to "London" was causing a route calculation
	// on EVERY page refresh, which adds up quickly during development
	const [locationState, setLocationState] = useState<LocationState>({
		pickupAddress: "",
		dropoffAddress: "",
		pickupFloor: "Ground floor",
		dropoffFloor: "Ground floor",
	});

	// Local storage keys (used only in clearLocations to remove legacy entries)
	const STORAGE_KEYS = {
		pickup: "removals.pickupAddress",
		dropoff: "removals.dropoffAddress",
	};

	const setPickupAddress = (address: string) => {
		setLocationState((prev) => ({ ...prev, pickupAddress: address }));
	};

	const setDropoffAddress = (address: string) => {
		setLocationState((prev) => ({ ...prev, dropoffAddress: address }));
	};

	const setPickupFloor = (floor: string) => {
		setLocationState((prev) => ({ ...prev, pickupFloor: floor }));
	};

	const setDropoffFloor = (floor: string) => {
		setLocationState((prev) => ({ ...prev, dropoffFloor: floor }));
	};

	const setRouteDistance = (distance: number, duration: number) => {
		// Only update if values actually changed to prevent unnecessary re-renders
		setLocationState((prev) => {
			if (prev.routeDistance === distance && prev.routeDuration === duration) {
				return prev; // Return same object to prevent re-render
			}
			return { ...prev, routeDistance: distance, routeDuration: duration };
		});
	};

	const clearLocations = () => {
		setLocationState({
			pickupAddress: "",
			dropoffAddress: "",
			pickupFloor: "Ground floor",
			dropoffFloor: "Ground floor",
			routeDistance: undefined,
			routeDuration: undefined,
		});
		try {
			localStorage.removeItem(STORAGE_KEYS.pickup);
			localStorage.removeItem(STORAGE_KEYS.dropoff);
			localStorage.removeItem("removals.routeCache"); // Clear route cache too
		} catch (e) {
			// no-op
		}
	};

	const hasLocations = locationState.pickupAddress.trim() !== "" && locationState.dropoffAddress.trim() !== "";

	const value: LocationContextType = {
		locationState,
		setPickupAddress,
		setDropoffAddress,
		setPickupFloor,
		setDropoffFloor,
		setRouteDistance,
		clearLocations,
		hasLocations,
	};

	return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
};
