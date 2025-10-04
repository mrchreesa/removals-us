"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface LocationState {
	pickupAddress: string;
	dropoffAddress: string;
	pickupFloor?: string;
	dropoffFloor?: string;
}

interface LocationContextType {
	locationState: LocationState;
	setPickupAddress: (address: string) => void;
	setDropoffAddress: (address: string) => void;
	setPickupFloor: (floor: string) => void;
	setDropoffFloor: (floor: string) => void;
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
	const [locationState, setLocationState] = useState<LocationState>({
		pickupAddress: "Manchester",
		dropoffAddress: "London",
		pickupFloor: "Ground floor",
		dropoffFloor: "Ground floor",
	});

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

	const clearLocations = () => {
		setLocationState({
			pickupAddress: "",
			dropoffAddress: "",
			pickupFloor: "Ground floor",
			dropoffFloor: "Ground floor",
		});
	};

	const hasLocations = locationState.pickupAddress.trim() !== "" && locationState.dropoffAddress.trim() !== "";

	const value: LocationContextType = {
		locationState,
		setPickupAddress,
		setDropoffAddress,
		setPickupFloor,
		setDropoffFloor,
		clearLocations,
		hasLocations,
	};

	return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
};
