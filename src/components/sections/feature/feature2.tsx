"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLocationContext } from "@/contexts/LocationContext";
import AddressInput from "@/components/shared/form/address-input";
import MainBtn from "@/components/shared/button/main-btn";

function Feature2({}) {
	const router = useRouter();
	const { locationState, setPickupAddress: setGlobalPickupAddress, setDropoffAddress: setGlobalDropoffAddress } = useLocationContext();

	const [pickupAddress, setPickupAddress] = useState("");
	const [dropoffAddress, setDropoffAddress] = useState("");
	const [pickupError, setPickupError] = useState("");
	const [dropoffError, setDropoffError] = useState("");
	const [mounted, setMounted] = useState(false);

	// Set initial values from context only on client side to avoid hydration errors
	useEffect(() => {
		setMounted(true);
		setPickupAddress(locationState.pickupAddress || "Manchester");
		setDropoffAddress(locationState.dropoffAddress || "London");
	}, [locationState.pickupAddress, locationState.dropoffAddress]);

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

	return (
		<div className="feature-area feat-2">
			<div className="container">
				<div className="feature-wrap">
					<div className="row gx-0">
						{/* Address Lookup Section */}
						<div className="md:row mt-20 md:mt-8">
							<div className="col-12">
								<div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
									<h3 className="text-2xl font-bold text-center pb-4 text-gray-800">Get Your Quote</h3>

									<div className="flex flex-col lg:flex-row gap-6 items-center">
										{/* Pickup Address */}
										<AddressInput
											value={pickupAddress}
											onChange={(value) => {
												setPickupAddress(value);
												setPickupError("");
											}}
											placeholder="Start typing pickup address..."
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
											placeholder="Start typing drop-off address..."
											className="flex-1 w-full"
											error={dropoffError}
											isLandingPage={true}
										/>
									</div>

									{/* Continue Button */}
									<div className="flex justify-center">
										<MainBtn onClick={handleContinue} text="CONTINUE" className={`px-8 py-3 text-lg mt-3 font-semibold rounded-full transition-all transform hover:scale-105 ${pickupAddress.trim() && dropoffAddress.trim() ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`} />
									</div>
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
