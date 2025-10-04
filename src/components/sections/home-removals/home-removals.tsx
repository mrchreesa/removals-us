"use client";

import React, { useMemo, useState } from "react";
import MainBtn from "@/components/shared/button/main-btn";
import { useLocationContext } from "@/contexts/LocationContext";
import AddressInput from "@/components/shared/form/address-input";
import DynamicRouteMap from "@/components/shared/map/dynamic-route-map";
import { FloorOptions } from "@/data/moving-items-seed";

function HomeRemovals() {
	const HOURLY_RATE = 80; // Excluding VAT

	const { locationState, setPickupAddress, setDropoffAddress, setPickupFloor, setDropoffFloor } = useLocationContext();

	const [currentStep, setCurrentStep] = useState<number>(1);

	const [hours, setHours] = useState<number>(2);
	const [men, setMen] = useState<number>(2);
	const [date, setDate] = useState<string>("");
	const [liftAvailable, setLiftAvailable] = useState<boolean>(false);
	const [parkingAvailable, setParkingAvailable] = useState<boolean>(false);
	const [name, setName] = useState<string>("");
	const [email, setEmail] = useState<string>("");
	const [phone, setPhone] = useState<string>("");
	const [specialInstructions, setSpecialInstructions] = useState<string>("");

	const today = useMemo(() => new Date().toISOString().split("T")[0], []);

	const subtotalExVat = useMemo(() => {
		const validHours = Number.isFinite(hours) ? Math.max(2, Math.floor(hours)) : 2;
		return validHours * HOURLY_RATE;
	}, [hours]);

	const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
		e.preventDefault();
		const payload = {
			service: "Home Removals - Hourly",
			ratePerHourExVat: HOURLY_RATE,
			hours: Math.max(2, Math.floor(hours || 2)),
			men,
			date,
			liftAvailable,
			parkingAvailable,
			pickupLocation: locationState.pickupAddress,
			pickupFloor: locationState.pickupFloor,
			deliveryLocation: locationState.dropoffAddress,
			deliveryFloor: locationState.dropoffFloor,
			name,
			email,
			phone,
			specialInstructions,
			subtotalExVat,
		};
		console.log("Home Removals Hourly - Submission", payload);
	};

	return (
		<div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			{/* Step 1: Hourly details */}
			{currentStep === 1 && (
				<div className="bg-white border-2 border-gray-200 rounded-2xl p-6 lg:p-8 shadow-lg shadow-gray-200/50">
					<div className="mb-6 lg:mb-8 text-center">
						<h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Home Removals - Hourly Service</h1>
						<p className="mt-2 text-gray-600 text-sm sm:text-base">£{HOURLY_RATE} per hour (ex VAT) • Minimum 2 hours</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5">
							<label className="block text-sm font-semibold text-gray-800 mb-2">Amount of hours</label>
							<input type="number" min={2} step={1} value={Number.isFinite(hours) ? hours : 2} onChange={(e) => setHours(parseInt(e.target.value || "2") || 2)} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-gray-800" />
							<p className="mt-1 text-xs text-gray-500">Minimum booking is 2 hours</p>
						</div>

						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5">
							<label className="block text-sm font-semibold text-gray-800 mb-2">How many man?</label>
							<select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-gray-800" value={men} onChange={(e) => setMen(parseInt(e.target.value))}>
								<option value={1}>1 man</option>
								<option value={2}>2 men</option>
								<option value={3}>3 men</option>
								<option value={4}>4 men</option>
							</select>
						</div>

						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5 md:col-span-2">
							<label className="block text-sm font-semibold text-gray-800 mb-2">Date</label>
							<input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="w-full md:w-1/2 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-gray-800" />
						</div>

						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5">
							<label className="inline-flex items-center gap-3 cursor-pointer select-none">
								<input type="checkbox" checked={liftAvailable} onChange={(e) => setLiftAvailable(e.target.checked)} className="w-5 h-5 border-2 border-gray-300 rounded-md" />
								<span className="text-gray-800 font-medium">Lift available?</span>
							</label>
						</div>

						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5">
							<label className="inline-flex items-center gap-3 cursor-pointer select-none">
								<input type="checkbox" checked={parkingAvailable} onChange={(e) => setParkingAvailable(e.target.checked)} className="w-5 h-5 border-2 border-gray-300 rounded-md" />
								<span className="text-gray-800 font-medium">
									Is parking available? <span className="text-gray-500 font-normal">(up to 20m no charge)</span>
								</span>
							</label>
						</div>
					</div>

					<div className="mt-6 lg:mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-start">
						<div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4 lg:p-5">
							<h3 className="text-lg font-semibold text-gray-900">Price summary</h3>
							<div className="mt-3 flex items-center justify-between">
								<span className="text-gray-700">Subtotal (ex VAT)</span>
								<span className="text-xl font-bold text-gray-900">£{subtotalExVat.toFixed(2)}</span>
							</div>
							<p className="mt-2 text-xs text-gray-500">
								Rate £{HOURLY_RATE}/hr • {Math.max(2, Math.floor(hours || 2))} hour(s) minimum applies
							</p>
						</div>

						<div className="flex md:justify-end">
							<MainBtn onClick={() => setCurrentStep(2)} text="Continue" className={`bg-blue-500 hover:bg-blue-600 text-white px-8 lg:px-10 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg ${!date ? "opacity-60 pointer-events-none" : ""}`} disabled={!date} />
						</div>
					</div>
				</div>
			)}

			{/* Step 2: Pickup & Dropoff */}
			{currentStep === 2 && (
				<div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white border-2 border-gray-200 rounded-2xl shadow-lg shadow-gray-200/50">
					<div className="mb-6 lg:mb-8 text-center">
						<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Where are you moving from and to?</h2>
						<p className="mt-2 text-gray-600 text-sm sm:text-base">Enter your pickup and delivery locations</p>
					</div>

					<div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
						<div className="space-y-4 lg:space-y-6">
							<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50">
								<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Pickup Details</h4>
								<div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
									<div className="md:col-span-3">
										<label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
										<AddressInput value={locationState.pickupAddress} onChange={(value) => setPickupAddress(value)} placeholder="Birnam Rd, Finsbury Park, London" />
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700 mb-2">Floor</label>
										<select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500" value={locationState.pickupFloor || "Ground floor"} onChange={(e) => setPickupFloor(e.target.value)}>
											{FloorOptions.map((floor, index) => (
												<option key={index} value={floor}>
													{floor}
												</option>
											))}
										</select>
									</div>
								</div>
							</div>

							<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50">
								<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Delivery Details</h4>
								<div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
									<div className="md:col-span-3">
										<label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
										<AddressInput value={locationState.dropoffAddress} onChange={(value) => setDropoffAddress(value)} placeholder="Collings Cl, London N22 8RL, UK" />
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700 mb-2">Floor</label>
										<select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500" value={locationState.dropoffFloor || "Ground floor"} onChange={(e) => setDropoffFloor(e.target.value)}>
											{FloorOptions.map((floor, index) => (
												<option key={index} value={floor}>
													{floor}
												</option>
											))}
										</select>
									</div>
								</div>
							</div>
						</div>

						<div className="xl:sticky xl:top-6">
							<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50">
								<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Route Preview</h4>
								<DynamicRouteMap pickupAddress={locationState.pickupAddress} dropoffAddress={locationState.dropoffAddress} className="h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden" />
							</div>
						</div>

						<div className="flex flex-col sm:flex-row gap-4 sm:justify-between mt-6 lg:mt-8">
							<MainBtn onClick={() => setCurrentStep(1)} text="Previous" className="bg-gray-500 hover:bg-gray-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-2 sm:order-1" />
							<MainBtn onClick={() => setCurrentStep(3)} text="Next Step" className="bg-blue-500 hover:bg-blue-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-1 sm:order-2" />
						</div>
					</div>
				</div>
			)}

			{/* Step 3: Contact & Additional Details */}
			{currentStep === 3 && (
				<div className="bg-white border-2 border-gray-200 rounded-2xl p-6 lg:p-8 shadow-lg shadow-gray-200/50">
					<div className="mb-6 lg:mb-8 text-center">
						<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Contact & Booking Details</h2>
						<p className="mt-2 text-gray-600 text-sm sm:text-base">Provide your contact information and preferences</p>
					</div>

					<form onSubmit={handleSubmit} noValidate>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
								<input className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" required />
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
								<input className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your.email@example.com" required />
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
								<input className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+44 7XXX XXXXXX" required />
							</div>
							<div className="md:col-span-2">
								<label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
								<textarea className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 resize-none" rows={4} value={specialInstructions} onChange={(e) => setSpecialInstructions(e.target.value)} placeholder="Any special instructions for pickup or delivery..." />
							</div>
						</div>

						<div className="flex flex-col sm:flex-row gap-4 sm:justify-between mt-6 lg:mt-8">
							<MainBtn onClick={() => setCurrentStep(2)} text="Previous" className="bg-gray-500 hover:bg-gray-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-2 sm:order-1" />
							<MainBtn type="submit" text="Get Quote" className="bg-blue-500 hover:bg-blue-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-1 sm:order-2" />
						</div>
					</form>
				</div>
			)}

			{/* Progress Indicator */}
			<div className="mt-8">
				<div className="flex items-center justify-center space-x-8">
					<div className={`flex items-center ${currentStep >= 1 ? "text-blue-500" : "text-gray-400"}`}>
						<div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep >= 1 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>1</div>
						<span className="ml-2 font-medium">Hourly</span>
					</div>
					<div className={`w-16 h-0.5 ${currentStep > 1 ? "bg-blue-500" : "bg-gray-200"}`} />
					<div className={`flex items-center ${currentStep >= 2 ? "text-blue-500" : "text-gray-400"}`}>
						<div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep >= 2 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>2</div>
						<span className="ml-2 font-medium">Locations</span>
					</div>
					<div className={`w-16 h-0.5 ${currentStep > 2 ? "bg-blue-500" : "bg-gray-200"}`} />
					<div className={`flex items-center ${currentStep >= 3 ? "text-blue-500" : "text-gray-400"}`}>
						<div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep === 3 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>3</div>
						<span className="ml-2 font-medium">Details</span>
					</div>
				</div>
			</div>
		</div>
	);
}

export default HomeRemovals;
