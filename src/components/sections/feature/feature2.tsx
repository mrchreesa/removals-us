"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useLocationContext } from "@/contexts/LocationContext";
import AddressInput from "@/components/shared/form/address-input";
import MainBtn from "@/components/shared/button/main-btn";
import { Wrapper } from "@googlemaps/react-wrapper";

function Feature2({}) {
	const router = useRouter();
	const { locationState, setPickupAddress: setGlobalPickupAddress, setDropoffAddress: setGlobalDropoffAddress, setRouteDistance } = useLocationContext();

	const [pickupAddress, setPickupAddress] = useState("");
	const [dropoffAddress, setDropoffAddress] = useState("");
	const [pickupError, setPickupError] = useState("");
	const [dropoffError, setDropoffError] = useState("");
	const [mounted, setMounted] = useState(false);

	// Set values from context only on client side to avoid hydration errors (no default addresses)
	useEffect(() => {
		setMounted(true);
		setPickupAddress(locationState.pickupAddress || "");
		setDropoffAddress(locationState.dropoffAddress || "");
	}, [locationState.pickupAddress, locationState.dropoffAddress]);

	// Early route calculation using Google Maps JS API (loaded via Wrapper)
	// Uses a small debounced effect to avoid excessive API calls while typing
	const debounceRef = useRef<number | null>(null);
	useEffect(() => {
		if (!mounted) return;
		// Clear previous debounce
		if (debounceRef.current) {
			window.clearTimeout(debounceRef.current);
		}

		debounceRef.current = window.setTimeout(() => {
			const hasBoth = pickupAddress.trim() && dropoffAddress.trim();
			if (!hasBoth) {
				setRouteDistance(0, 0);
				return;
			}

			// Ensure Google Maps is available (Wrapper ensures loading on the page)
			if (typeof window !== "undefined" && (window as any).google && (window as any).google.maps) {
				try {
					const directionsService = new (window as any).google.maps.DirectionsService();
					directionsService.route(
						{
							origin: pickupAddress,
							destination: dropoffAddress,
							travelMode: (window as any).google.maps.TravelMode.DRIVING,
							region: "US",
						},
						(result: google.maps.DirectionsResult | null, status: google.maps.DirectionsStatus) => {
							if (status === (window as any).google.maps.DirectionsStatus.OK && result && result.routes.length > 0 && result.routes[0].legs && result.routes[0].legs.length > 0) {
								const leg = result.routes[0].legs[0];
								const distanceInMeters = leg.distance?.value || 0;
								const durationInSeconds = leg.duration?.value || 0;
								const distanceInMiles = distanceInMeters * 0.000621371;
								const durationInMinutes = durationInSeconds / 60;
								setRouteDistance(parseFloat(distanceInMiles.toFixed(2)), parseFloat(durationInMinutes.toFixed(0)));
							} else {
								// If route cannot be calculated, clear distance so discount isn't applied incorrectly
								setRouteDistance(0, 0);
							}
						},
					);
				} catch (e) {
					setRouteDistance(0, 0);
				}
			}
		}, 400);

		return () => {
			if (debounceRef.current) {
				window.clearTimeout(debounceRef.current);
			}
		};
	}, [mounted, pickupAddress, dropoffAddress, setRouteDistance]);

	const handleContinue = () => {
		if (!pickupAddress.trim()) {
			setPickupError("Please select a pickup address");
			return;
		}
		if (!dropoffAddress.trim()) {
			setDropoffError("Please select a drop off address");
			return;
		}

		// Save addresses to global state
		setGlobalPickupAddress(pickupAddress);
		setGlobalDropoffAddress(dropoffAddress);

		// Navigate to services page
		router.push("/services");
	};

	const apiKey = process.env.NEXT_PUBLIC_MAPS_API_KEY || process.env.MAPS_API_KEY || "";

	return (
		<div className="feature-area feat-2 overflow-visible">
			<div className="container overflow-visible">
				<div className="feature-wrap overflow-visible">
					<div className="row gx-0 overflow-visible">
						{/* Address Lookup Section */}
						<div className="md:row mt-20 md:mt-8 overflow-visible">
							<div className="col-12 overflow-visible">
								<div className="bg-gray-50 p-8 rounded-2xl shadow-lg overflow-visible">
									<h3 className="text-2xl font-bold text-center pb-4 text-gray-800">Get an Estimate</h3>

									<div className="flex flex-col lg:flex-row gap-6 items-center overflow-visible">
										{/* Pickup Address */}
										<AddressInput
											value={pickupAddress}
											onChange={(value) => {
												setPickupAddress(value);
												setPickupError("");
											}}
											placeholder="e.g. 500 N Michigan Ave, Chicago, IL 60611"
											className="flex-1 w-full"
											error={pickupError}
											isLandingPage={true}
										/>

										{/* Swap Icon */}
										<div className="flex-shrink-0">
											<div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
												<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
												</svg>
											</div>
										</div>

										{/* Drop-off Address */}
										<AddressInput
											value={dropoffAddress}
											onChange={(value) => {
												setDropoffAddress(value);
												setDropoffError("");
											}}
											placeholder="e.g. 101 W Wisconsin Ave, Milwaukee, WI 53203"
											className="flex-1 w-full"
											error={dropoffError}
											isLandingPage={true}
										/>
									</div>

									{/* Continue Button */}
									<div className="flex justify-center">
										<MainBtn onClick={handleContinue} text="CONTINUE" className={`px-8 py-3 text-lg mt-3 font-semibold rounded-full transition-all transform hover:scale-105 ${pickupAddress.trim() && dropoffAddress.trim() ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`} />
									</div>

									{/* Hidden Wrapper to ensure Google Maps JS API is available for early route calculation */}
									{apiKey ? (
										<Wrapper apiKey={apiKey as string} libraries={["places", "geometry"]}>
											{/* Intentionally empty; the effect above uses the loaded API to compute route */}
											<div style={{ display: "none" }} />
										</Wrapper>
									) : null}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Feature2;
