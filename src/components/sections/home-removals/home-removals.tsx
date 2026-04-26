"use client";

import React, { useMemo, useState, useEffect } from "react";
import MainBtn from "@/components/shared/button/main-btn";
import { useLocationContext } from "@/contexts/LocationContext";
import { bookingService } from "@/services/booking.service";
import LocationStep from "@/components/shared/form/location-step";
import "@/app/assets/css/courier-service-form.css";

/** US pricing: USD, pre-tax. Sales tax is an estimate (Chicago-area–typical rate). */
const EXACT_TIME_FEE_USD = 30;
const US_SALES_TAX_RATE = 0.1025;
const FREE_MILE_THRESHOLD = 40;
const PER_MILE_OVERAGE_USD = 2;
const PARKING_FREE_FT = 65;

function HomeRemovals() {
	const HOURLY_RATE = 99; // Standard 2-mover rate (USD, before tax)

	const { locationState, setPickupAddress, setDropoffAddress, setPickupFloor, setDropoffFloor } = useLocationContext();

	const [currentStep, setCurrentStep] = useState<number>(1);

	const [hours, setHours] = useState<number>(2);
	const [men, setMen] = useState<number>(2);
	const [date, setDate] = useState<string>("");
	const [timeSlot, setTimeSlot] = useState<string>("");
	const [exactTime, setExactTime] = useState<string>("");
	const [pickupLiftAvailable, setPickupLiftAvailable] = useState<boolean>(false);
	const [deliveryLiftAvailable, setDeliveryLiftAvailable] = useState<boolean>(false);
	const [parkingDistance, setParkingDistance] = useState<number>(0);
	const [parkingAvailable, setParkingAvailable] = useState<boolean>(true);
	const [name, setName] = useState<string>("");
	const [email, setEmail] = useState<string>("");
	const [phone, setPhone] = useState<string>("");
	const [specialInstructions, setSpecialInstructions] = useState<string>("");
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
	const [today, setToday] = useState<string>("");
	const [showSurchargeInfo, setShowSurchargeInfo] = useState<boolean>(false);

	// Set today's date only on client side to avoid hydration errors
	useEffect(() => {
		setToday(new Date().toISOString().split("T")[0]);
	}, []);

	// Calculate booking date surcharge based on selected date
	const getBookingDateSurcharge = (): number => {
		if (!date) return 0;

		const selectedDate = new Date(date);
		const todayDate = new Date();
		const tomorrowDate = new Date();

		// Reset time portions for accurate comparison
		todayDate.setHours(0, 0, 0, 0);
		tomorrowDate.setHours(0, 0, 0, 0);
		tomorrowDate.setDate(tomorrowDate.getDate() + 1);
		selectedDate.setHours(0, 0, 0, 0);

		// Same day booking - 50% surcharge
		if (selectedDate.getTime() === todayDate.getTime()) {
			return 50;
		}

		// Next day booking - 25% surcharge
		if (selectedDate.getTime() === tomorrowDate.getTime()) {
			return 25;
		}

		return 0;
	};

	// Calculate distance charge based on route distance
	const calculateDistanceCharge = (): number => {
		const distance = locationState.routeDistance || 0;

		if (distance <= FREE_MILE_THRESHOLD) {
			return 0;
		}

		const extraMiles = distance - FREE_MILE_THRESHOLD;
		return extraMiles * PER_MILE_OVERAGE_USD;
	};

	const getHourlyRateByMen = (menCount: number): number => {
		switch (menCount) {
			case 1:
				return 75;
			case 2:
				return 99;
			case 3:
				return 125;
			case 4:
				return 185;
			default:
				return 99;
		}
	};

	// Floor surcharge by level; if elevator is available on upper floors, lower percentage applies
	const getFloorPercentage = (floor: string, liftAvailable: boolean): number => {
		if (liftAvailable && floor !== "Ground" && floor !== "Ground floor") {
			return 10;
		}

		// Otherwise, use the standard floor charges
		const floorMap: { [key: string]: number } = {
			"Ground": 0,
			"Ground floor": 0,
			"1st floor": 15,
			"2nd floor": 30,
			"3rd floor": 45,
			"4th floor": 55,
			"5th floor": 65,
		};
		return floorMap[floor] || 0;
	};

	// Calculate parking charge based on distance
	const calculateParkingCharge = (): number => {
		// If parking is within the free foot allowance from the door, no charge
		if (parkingAvailable) {
			return 0;
		}

		const chargeableDistance = Math.max(0, parkingDistance - PARKING_FREE_FT);

		// Each 10 ft beyond free zone adds 10% to the relevant subtotal
		const percentageCharge = (chargeableDistance / 10) * 10;

		// Calculate base cost
		const validHours = Number.isFinite(hours) ? Math.max(2, Math.floor(hours)) : 2;
		const hourlyRate = getHourlyRateByMen(men);
		const baseCost = validHours * hourlyRate;
		const exactTimeSurcharge = timeSlot === "exact" ? EXACT_TIME_FEE_USD : 0;
		const baseSubtotal = baseCost + exactTimeSurcharge;

		// Calculate booking date surcharge
		const bookingDateSurchargePercentage = getBookingDateSurcharge();
		const bookingDateSurcharge = (baseSubtotal * bookingDateSurchargePercentage) / 100;
		const subtotalWithDateSurcharge = baseSubtotal + bookingDateSurcharge;

		// Calculate floor charges
		const pickupFloor = locationState.pickupFloor || "Ground";
		const deliveryFloor = locationState.dropoffFloor || "Ground";
		const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
		const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
		const pickupFloorCharge = (subtotalWithDateSurcharge * pickupFloorPercentage) / 100;
		const deliveryFloorCharge = (subtotalWithDateSurcharge * deliveryFloorPercentage) / 100;

		const subtotalWithFloors = subtotalWithDateSurcharge + pickupFloorCharge + deliveryFloorCharge;

		return (subtotalWithFloors * percentageCharge) / 100;
	};

	// Calculate the complete subtotal including all charges
	const subtotalExVat = useMemo(() => {
		const validHours = Number.isFinite(hours) ? Math.max(2, Math.floor(hours)) : 2;
		const hourlyRate = getHourlyRateByMen(men);
		const baseCost = validHours * hourlyRate;
		const exactTimeSurcharge = timeSlot === "exact" ? EXACT_TIME_FEE_USD : 0;
		const baseSubtotal = baseCost + exactTimeSurcharge;

		// Calculate booking date surcharge (same day 50%, next day 25%)
		const bookingDateSurchargePercentage = getBookingDateSurcharge();
		const bookingDateSurcharge = (baseSubtotal * bookingDateSurchargePercentage) / 100;
		const subtotalWithDateSurcharge = baseSubtotal + bookingDateSurcharge;

		// Calculate floor charges based on subtotal with date surcharge
		const pickupFloor = locationState.pickupFloor || "Ground";
		const deliveryFloor = locationState.dropoffFloor || "Ground";
		const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
		const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
		const pickupFloorCharge = (subtotalWithDateSurcharge * pickupFloorPercentage) / 100;
		const deliveryFloorCharge = (subtotalWithDateSurcharge * deliveryFloorPercentage) / 100;

		// Calculate parking charge
		const parkingCharge = calculateParkingCharge();

		// Calculate distance charge
		const distanceCharge = calculateDistanceCharge();

		// Return total with all charges
		return subtotalWithDateSurcharge + pickupFloorCharge + deliveryFloorCharge + parkingCharge + distanceCharge;
	}, [hours, men, timeSlot, date, locationState.pickupFloor, locationState.dropoffFloor, locationState.routeDistance, pickupLiftAvailable, deliveryLiftAvailable, parkingDistance, parkingAvailable]);

	const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitStatus(null);

		try {
			// Calculate all pricing components
			const validHours = Math.max(2, Math.floor(hours || 2));
			const hourlyRate = getHourlyRateByMen(men);
			const baseRate = validHours * hourlyRate;
			const exactTimeCharge = timeSlot === "exact" ? EXACT_TIME_FEE_USD : 0;
			const baseSubtotal = baseRate + exactTimeCharge;

			const bookingDateSurchargePercentage = getBookingDateSurcharge();
			const bookingDateSurcharge = (baseSubtotal * bookingDateSurchargePercentage) / 100;
			const subtotalWithDateSurcharge = baseSubtotal + bookingDateSurcharge;

			const pickupFloor = locationState.pickupFloor || "Ground";
			const deliveryFloor = locationState.dropoffFloor || "Ground";
			const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
			const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
			const pickupFloorCharge = (subtotalWithDateSurcharge * pickupFloorPercentage) / 100;
			const deliveryFloorCharge = (subtotalWithDateSurcharge * deliveryFloorPercentage) / 100;
			const floorCharges = pickupFloorCharge + deliveryFloorCharge;

			const parkingCharge = calculateParkingCharge();
			const distanceCharge = calculateDistanceCharge();
			const vatAmount = subtotalExVat * US_SALES_TAX_RATE;
			const totalAmount = subtotalExVat + vatAmount;

			const result = await bookingService.createRemovalBooking({
				name,
				email,
				phone,
				pickupLocation: locationState.pickupAddress,
				pickupFloor: locationState.pickupFloor || "Ground floor",
				pickupLiftAvailable,
				deliveryLocation: locationState.dropoffAddress,
				deliveryFloor: locationState.dropoffFloor || "Ground floor",
				deliveryLiftAvailable,
				hours: validHours,
				men,
				date,
				timeSlot,
				exactTime: timeSlot === "exact" ? exactTime : undefined,
				parkingDistance,
				parkingAvailable,
				specialInstructions,
				subtotalExVat,
				baseRate,
				exactTimeCharge,
				bookingDateSurcharge,
				floorCharges,
				parkingCharge,
				distanceCharge,
				vatAmount,
				totalAmount,
				routeDistance: locationState.routeDistance,
			});

			if (result.success) {
				// Create Stripe Checkout session and redirect
				try {
					// Create detailed line items for Stripe checkout
					const stripeLineItems = [];

					// Add service description with addresses
					const serviceDescription = `Pickup: ${locationState.pickupAddress}\nDelivery: ${locationState.dropoffAddress}\nDate: ${date}`;

					// Add base service
					stripeLineItems.push({
						name: `Residential move (hourly)`,
						amount: Math.round(baseRate * 100),
						quantity: 1,
						description: `${validHours} hours × ${men} ${men === 1 ? "mover" : "movers"}\n${serviceDescription}`,
					});

					// Add additional charges as separate line items if they exist
					if (exactTimeCharge > 0) {
						stripeLineItems.push({
							name: "Exact Time Slot",
							amount: Math.round(exactTimeCharge * 100),
							quantity: 1,
							description: `Scheduled for ${exactTime}`,
						});
					}

					if (bookingDateSurcharge > 0) {
						stripeLineItems.push({
							name: "Date Surcharge",
							amount: Math.round(bookingDateSurcharge * 100),
							quantity: 1,
							description: "Same-day or next-day booking",
						});
					}

					if (floorCharges > 0) {
						stripeLineItems.push({
							name: "Floor Charges",
							amount: Math.round(floorCharges * 100),
							quantity: 1,
							description: `Pickup Floor: ${locationState.pickupFloor || "Ground"}, Delivery Floor: ${locationState.dropoffFloor || "Ground"}`,
						});
					}

					if (parkingCharge > 0) {
						stripeLineItems.push({
							name: "Parking Distance Charge",
							amount: Math.round(parkingCharge * 100),
							quantity: 1,
							description: `Carry from parking: ${parkingDistance} ft from entrance`,
						});
					}

					if (distanceCharge > 0) {
						stripeLineItems.push({
							name: "Distance charge",
							amount: Math.round(distanceCharge * 100),
							quantity: 1,
							description: `Beyond ${FREE_MILE_THRESHOLD} mi — route: ${locationState.routeDistance?.toFixed(1)} miles`,
						});
					}

					if (vatAmount > 0) {
						stripeLineItems.push({
							name: "Estimated sales tax",
							amount: Math.round(vatAmount * 100),
							quantity: 1,
							description: `Est. ${(US_SALES_TAX_RATE * 100).toFixed(2)}% (varies by location)`,
						});
					}

					const checkoutRes = await fetch("/api/checkout", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							lineItems: stripeLineItems,
							metadata: {
								service: "home-removals",
								bookingId: String((result as any).data?.id || ""),
								pickupLocation: locationState.pickupAddress,
								deliveryLocation: locationState.dropoffAddress,
							},
							customer_email: email,
						}),
					});
					const checkoutJson = await checkoutRes.json();
					if (checkoutRes.ok && checkoutJson?.url) {
						window.location.href = checkoutJson.url as string;
						return;
					} else {
						throw new Error(checkoutJson?.error || "Failed to start checkout");
					}
				} catch (checkoutErr: any) {
					setSubmitStatus({
						type: "error",
						message: checkoutErr?.message || "Failed to start checkout. Please try again.",
					});
				}
			} else {
				setSubmitStatus({
					type: "error",
					message: result.error || "Failed to submit booking. Please try again.",
				});
			}
		} catch (error) {
			setSubmitStatus({
				type: "error",
				message: "An unexpected error occurred. Please try again.",
			});
			console.error("Submission error:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			{/* Step 1: Hourly details */}
			{currentStep === 1 && (
				<div className="bg-white border-2 border-gray-200 rounded-2xl p-6 lg:p-8 shadow-lg shadow-gray-200/50">
					<div className="mb-6 lg:mb-8 text-center">
						<h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Local moving (hourly)</h1>
						<p className="mt-2 text-gray-600 text-sm sm:text-base">From ${HOURLY_RATE}/hr (plus tax) • 2-hour minimum</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-5  lg:gap-6">
						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5 bg-gradient-to-br from-blue-50 to-indigo-50">
							<label className="block text-sm font-semibold text-gray-800 mb-2">Number of hours</label>
							<input type="number" min={2} step={1} value={Number.isFinite(hours) ? hours : 2} onChange={(e) => setHours(parseInt(e.target.value || "2") || 2)} className="w-full px-4 py-3 border-2 border-gray-300 !bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-gray-800" />
							<div className="mt-1 p-1 bg-blue-50  border-blue-200 rounded-lg">
								<div className="flex items-start gap-2">
									<p className="!text-sm !text-gray-700 flex-1">
										Allow time to drive from pickup to drop-off. <br />
										Not sure? Call us for a quick estimate.
									</p>
									<button type="button" onClick={() => setShowSurchargeInfo(true)} className="flex-shrink-0 w-5 h-5 !rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 transition-colors text-xs font-bold" aria-label="Additional information">
										i
									</button>
								</div>
							</div>
						</div>

						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5 bg-gradient-to-br from-blue-50 to-indigo-50">
							<label className="block text-sm font-semibold text-gray-800 mb-2">Crew size</label>
							<select className="w-full px-4 py-3 border-2 border-gray-300 !bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-gray-800" value={men} onChange={(e) => setMen(parseInt(e.target.value))}>
								<option value={2}>2 movers — $99/hr (standard)</option>
								<option value={3}>3 movers — $125/hr (larger homes)</option>
								<option value={4}>4 movers + truck — $185/hr (big jobs)</option>
							</select>
							<p className="mt-1 !text-xs text-gray-500">Rate updates automatically from your selection</p>
						</div>

						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5 bg-gradient-to-br from-blue-50 to-indigo-50">
							<label className="block text-sm font-semibold text-gray-800 mb-2">Date</label>
							<input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-300 !bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-gray-800" />
						</div>

						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-5 bg-gradient-to-br from-blue-50 to-indigo-50">
							<label className="block text-sm font-semibold text-gray-800 mb-2">Time Slot</label>
							<select
								value={timeSlot}
								onChange={(e) => {
									setTimeSlot(e.target.value);
									if (e.target.value !== "exact") {
										setExactTime("");
									}
								}}
								className="w-full px-4 py-3 border-2 border-gray-300 !bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-gray-800"
							>
								<option value="">Select a time slot</option>
								<option value="morning">Morning (8am - 12pm)</option>
								<option value="afternoon">Afternoon (12pm - 6pm)</option>
								<option value="exact">{`Pick an exact time (+$${EXACT_TIME_FEE_USD})`}</option>
							</select>
							{timeSlot === "exact" && (
								<div className="mt-3">
									<label className="block text-xs font-medium text-gray-600 mb-1">Select exact time</label>
									<input type="time" min="08:00" max="18:00" value={exactTime} onChange={(e) => setExactTime(e.target.value)} className="w-full px-4 py-3 border-2 bg-white border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-gray-800" />
									<p className="mt-1 !text-xs text-gray-500">Available from 8:00 AM to 6:00 PM</p>
								</div>
							)}
						</div>
					</div>

					<div className="mt-6 lg:mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-start">
						<div className="bg-gray-50 border-2 border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 lg:p-5">
							<h3 className="text-lg font-semibold text-gray-900">Price summary</h3>
							{(() => {
								const bookingDateSurchargePercentage = getBookingDateSurcharge();
								const baseRate = Math.max(2, Math.floor(hours || 2)) * getHourlyRateByMen(men);
								const exactTimeCost = timeSlot === "exact" ? EXACT_TIME_FEE_USD : 0;
								const baseSubtotal = baseRate + exactTimeCost;
								const bookingDateSurchargeAmount = (baseSubtotal * bookingDateSurchargePercentage) / 100;

								return (
									<>
										<div className="mt-3 flex items-center justify-between text-sm">
											<span className="text-gray-700">
												{`Base rate (${Math.max(2, Math.floor(hours || 2))}h × $${getHourlyRateByMen(men)})`}
											</span>
											<span className="text-gray-900">${baseRate.toFixed(2)}</span>
										</div>
										{timeSlot === "exact" && (
											<div className="mt-2 flex items-center justify-between text-sm">
												<span className="text-gray-700">Exact time</span>
												<span className="text-gray-900">${EXACT_TIME_FEE_USD.toFixed(2)}</span>
											</div>
										)}
										{bookingDateSurchargePercentage > 0 && (
											<div className="mt-2 flex items-center justify-between text-sm">
												<span className="text-gray-700">{bookingDateSurchargePercentage === 50 ? "Same-day booking" : "Next-day booking"}</span>
												<span className="text-gray-900">${bookingDateSurchargeAmount.toFixed(2)}</span>
											</div>
										)}
										<div className="mt-3 pt-3 border-t border-gray-300 flex items-center justify-between">
											<span className="text-gray-700 font-semibold">Subtotal (before tax)</span>
											<span className="text-xl font-bold text-gray-900">${subtotalExVat.toFixed(2)}</span>
										</div>
										{!timeSlot && (
											<p className="mt-2 text-xs text-gray-500">
												{`$${getHourlyRateByMen(men)}/hr`} • {Math.max(2, Math.floor(hours || 2))} hour(s) minimum
											</p>
										)}
									</>
								);
							})()}
						</div>

						<div className="flex md:justify-end">
							<MainBtn onClick={() => setCurrentStep(2)} text="Continue" className={`bg-blue-500 hover:bg-blue-600 text-white px-8 lg:px-10 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg ${!date || !timeSlot || (timeSlot === "exact" && !exactTime) ? "opacity-60 pointer-events-none" : ""}`} disabled={!date || !timeSlot || (timeSlot === "exact" && !exactTime)} />
						</div>
					</div>
				</div>
			)}

			{/* Step 2: Pickup & Dropoff */}
			{currentStep === 2 && (
				<div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white border-2 border-gray-200 rounded-2xl shadow-lg shadow-gray-200/50">
					<LocationStep
						pickupLocation={locationState.pickupAddress}
						pickupFloor={locationState.pickupFloor || "Ground"}
						deliveryLocation={locationState.dropoffAddress}
						deliveryFloor={locationState.dropoffFloor || "Ground"}
						pickupLiftAvailable={pickupLiftAvailable}
						deliveryLiftAvailable={deliveryLiftAvailable}
						onPickupLocationChange={setPickupAddress}
						onPickupFloorChange={setPickupFloor}
						onDeliveryLocationChange={setDropoffAddress}
						onDeliveryFloorChange={setDropoffFloor}
						onPickupLiftAvailableChange={setPickupLiftAvailable}
						onDeliveryLiftAvailableChange={setDeliveryLiftAvailable}
						onPrevious={() => setCurrentStep(1)}
						onNext={() => setCurrentStep(3)}
						demoRoutePreview
					/>
				</div>
			)}

			{/* Step 3: Contact & Additional Details */}
			{currentStep === 3 && (
				<div className="space-y-6 lg:space-y-8">
					<div className="text-center lg:text-left">
						<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Contact & Booking Details</h2>
						<p className="text-gray-600 text-sm sm:text-base">Provide your contact information and preferences</p>
					</div>

					<form onSubmit={handleSubmit} noValidate>
						{/* Layout: Left contact form, Right booking summary */}
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
							{/* Contact Form */}
							<div className="lg:col-span-9">
								<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-gray-300/30 transition-all duration-300">
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
											<input className="w-full px-4 py-3 text-gray-800 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" required />
										</div>

										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
											<input className="w-full px-4 py-3 text-gray-800 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your.email@example.com" required />
										</div>

										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
											<input className="w-full px-4 py-3 text-gray-800 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(312) 555-0198" required />
										</div>

										{/* Parking Distance Slider */}
										<div className="md:col-span-1">
											<label className="block text-sm font-medium text-gray-700 mb-2">
												Parking distance from the entrance
												<span className="ml-2 text-xs font-normal text-green-600">(First {PARKING_FREE_FT} ft free)</span>
											</label>
											<div className="relative p-2 bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg border-2 border-gray-200">
												<div className="flex items-center justify-between mb-2">
													<div className="flex items-center gap-2">
														<span className="text-sm font-bold text-gray-800">{parkingDistance} ft</span>
														{parkingDistance <= PARKING_FREE_FT && (
															<div className="flex w-full justify-center">
																<div className="px-1 py-0.3 bg-green-100 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1">
																	<svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
																		<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
																	</svg>
																	Free
																</div>
															</div>
														)}
													</div>
													{parkingDistance > PARKING_FREE_FT && <span className="text-xs text-gray-600">+{parkingDistance - PARKING_FREE_FT} ft overage</span>}
												</div>

												<div className="relative">
													<input
														type="range"
														min="0"
														max="200"
														step="10"
														value={parkingDistance}
														onChange={(e) => {
															const value = parseInt(e.target.value);
															setParkingDistance(value);
															setParkingAvailable(value <= PARKING_FREE_FT);
														}}
														className="w-full h-1.5 rounded-lg appearance-none cursor-pointer parking-slider"
														style={{
															background: `linear-gradient(to right, 
																#10b981 0%, 
																#10b981 ${(PARKING_FREE_FT / 200) * 100}%, 
																#fbbf24 ${(PARKING_FREE_FT / 200) * 100}%, 
																#fbbf24 100%)`,
														}}
													/>
													<style jsx>{`
														.parking-slider::-webkit-slider-thumb {
															appearance: none;
															width: 20px;
															height: 20px;
															border-radius: 50%;
															background: #1e40af;
															cursor: pointer;
															border: 3px solid white;
															box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
															transition: transform 0.15s ease;
														}
														.parking-slider::-webkit-slider-thumb:hover {
															transform: scale(1.15);
															box-shadow: 0 3px 12px rgba(30, 64, 175, 0.4);
														}
														.parking-slider::-moz-range-thumb {
															width: 20px;
															height: 20px;
															border-radius: 50%;
															background: #1e40af;
															cursor: pointer;
															border: 3px solid white;
															box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
															transition: transform 0.15s ease;
														}
														.parking-slider::-moz-range-thumb:hover {
															transform: scale(1.15);
															box-shadow: 0 3px 12px rgba(30, 64, 175, 0.4);
														}
													`}</style>
												</div>
											</div>
										</div>

										<div className="md:col-span-2">
											<label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
											<textarea className="w-full px-4 py-3 text-gray-800 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200 resize-none" rows={4} value={specialInstructions} onChange={(e) => setSpecialInstructions(e.target.value)} placeholder="Any special instructions for pickup or delivery..." />
										</div>
									</div>
								</div>

								{/* Status Message */}
								{submitStatus && (
									<div className={`p-4 rounded-lg mt-4 ${submitStatus.type === "success" ? "bg-green-100 text-green-800 border-2 border-green-300" : "bg-red-100 text-red-800 border-2 border-red-300"}`}>
										<p className="font-medium">{submitStatus.message}</p>
									</div>
								)}
							</div>

							{/* Booking Summary Sidebar */}
							<aside className="lg:col-span-3">
								<div className="selected-items-sidebar sticky top-6">
									<div className="sidebar-header">
										<div className="sidebar-title">
											<h5>Booking Summary</h5>
										</div>
									</div>

									<div className="space-y-3 mb-4">
										<div className="flex justify-between text-sm">
											<span className="text-gray-600">Service:</span>
											<span className="font-semibold text-gray-900">Local moving</span>
										</div>
										<div className="flex justify-between text-sm">
											<span className="text-gray-600">Duration:</span>
											<span className="font-semibold text-gray-900">{Math.max(2, Math.floor(hours || 2))} hours</span>
										</div>
										<div className="flex justify-between text-sm">
											<span className="text-gray-600">Crew:</span>
											<span className="font-semibold text-gray-900">
												{men} {men === 1 ? "mover" : "movers"}
											</span>
										</div>
										<div className="flex justify-between text-sm">
											<span className="text-gray-600">Date:</span>
											<span className="font-semibold text-gray-900">{date || "Not set"}</span>
										</div>
										<div className="flex justify-between text-sm">
											<span className="text-gray-600">Time Slot:</span>
											<span className="font-semibold text-gray-900 capitalize">{timeSlot === "exact" ? `Exact: ${exactTime}` : timeSlot || "Not set"}</span>
										</div>
										{locationState.routeDistance && locationState.routeDistance > 0 && (
											<div className="flex justify-between text-sm">
												<span className="text-gray-600">Distance:</span>
												<span className="font-semibold text-gray-900">{locationState.routeDistance.toFixed(1)} miles</span>
											</div>
										)}
									</div>

									<div className="sidebar-footer">
										{/* Base rate */}
										<div className="mb-2 pb-2 border-b border-gray-200">
											<div className="flex justify-between text-xs text-gray-600">
												<span className="font-medium">Base rate</span>
												<span className="font-medium">${(Math.max(2, Math.floor(hours || 2)) * getHourlyRateByMen(men)).toFixed(2)}</span>
											</div>
										</div>

										{/* Exact time slot surcharge */}
										{timeSlot === "exact" && (
											<div className="mb-2 pb-2 border-b border-gray-200">
												<div className="flex justify-between text-xs text-gray-600 mb-1">
													<span>Exact time</span>
													<span>${EXACT_TIME_FEE_USD.toFixed(2)}</span>
												</div>
											</div>
										)}

										{/* Booking date surcharge */}
										{(() => {
											const bookingDateSurchargePercentage = getBookingDateSurcharge();
											if (bookingDateSurchargePercentage === 0) return null;

											const baseRate = Math.max(2, Math.floor(hours || 2)) * getHourlyRateByMen(men);
											const exactTimeCost = timeSlot === "exact" ? EXACT_TIME_FEE_USD : 0;
											const baseSubtotal = baseRate + exactTimeCost;
											const bookingDateSurchargeAmount = (baseSubtotal * bookingDateSurchargePercentage) / 100;

											return (
												<div className="mb-2 pb-2 border-b border-gray-200">
													<div className="flex justify-between text-xs text-gray-600 mb-1">
														<span>{bookingDateSurchargePercentage === 50 ? "Same-day booking" : "Next-day booking"}</span>
														<span>${bookingDateSurchargeAmount.toFixed(2)}</span>
													</div>
												</div>
											);
										})()}

										{/* Floor charges if applicable */}
										{(() => {
											const validHours = Number.isFinite(hours) ? Math.max(2, Math.floor(hours)) : 2;
											const hourlyRate = getHourlyRateByMen(men);
											const baseCost = validHours * hourlyRate;
											const exactTimeSurcharge = timeSlot === "exact" ? EXACT_TIME_FEE_USD : 0;
											const baseSubtotal = baseCost + exactTimeSurcharge;

											// Include booking date surcharge in floor charge calculation
											const bookingDateSurchargePercentage = getBookingDateSurcharge();
											const bookingDateSurcharge = (baseSubtotal * bookingDateSurchargePercentage) / 100;
											const subtotalWithDateSurcharge = baseSubtotal + bookingDateSurcharge;

											const pickupFloor = locationState.pickupFloor || "Ground";
											const deliveryFloor = locationState.dropoffFloor || "Ground";
											const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
											const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
											const pickupFloorCharge = (subtotalWithDateSurcharge * pickupFloorPercentage) / 100;
											const deliveryFloorCharge = (subtotalWithDateSurcharge * deliveryFloorPercentage) / 100;

											return (
												(pickupFloorCharge > 0 || deliveryFloorCharge > 0) && (
													<div className="mb-2 pb-2 border-b border-gray-200">
														{pickupFloorCharge > 0 && (
															<div className="flex justify-between text-xs text-gray-600 mb-1">
																<span>
																	Pickup — {pickupFloor}
																	{pickupLiftAvailable ? " (elevator)" : ""}
																</span>
																<span>${pickupFloorCharge.toFixed(2)}</span>
															</div>
														)}
														{deliveryFloorCharge > 0 && (
															<div className="flex justify-between text-xs text-gray-600 mb-1">
																<span>
																	Delivery — {deliveryFloor}
																	{deliveryLiftAvailable ? " (elevator)" : ""}
																</span>
																<span>${deliveryFloorCharge.toFixed(2)}</span>
															</div>
														)}
													</div>
												)
											);
										})()}

										{/* Parking charge if applicable */}
										{(() => {
											const parkingCharge = calculateParkingCharge();
											const chargeableDistance = Math.max(0, parkingDistance - PARKING_FREE_FT);
											const percentageCharge = (chargeableDistance / 10) * 10;

											return (
												parkingCharge > 0 &&
												!parkingAvailable && (
													<div className="mb-2 pb-2 border-b border-gray-200">
														<div className="flex justify-between text-xs text-gray-600 mb-1">
															<span className="flex items-center gap-1">Parking access ({percentageCharge}%)</span>
															<span>${parkingCharge.toFixed(2)}</span>
														</div>
													</div>
												)
											);
										})()}

										{/* Distance charge if applicable */}
										{(() => {
											const distanceCharge = calculateDistanceCharge();
											return (
												distanceCharge > 0 && (
													<div className="mb-2 pb-2 border-b border-gray-200">
														<div className="flex justify-between text-xs text-gray-600 mb-1">
															<span>Long-distance</span>
															<span>${distanceCharge.toFixed(2)}</span>
														</div>
													</div>
												)
											);
										})()}

										<div className="mb-2 pb-2 border-b border-gray-200">
											<div className="flex justify-between text-xs text-gray-600">
												<span className="font-medium">Subtotal (before tax)</span>
												<span className="font-medium">${subtotalExVat.toFixed(2)}</span>
											</div>
										</div>

										<div className="subtotal-row">
											<span className="subtotal-label">Est. total (incl. tax)</span>
											<span className="subtotal-amount">${(subtotalExVat * (1 + US_SALES_TAX_RATE)).toFixed(2)}</span>
										</div>
										<p className="text-xs text-gray-500 mt-2 text-center">Includes est. {`${(US_SALES_TAX_RATE * 100).toFixed(2)}%`} sales tax (varies by address)</p>
									</div>
								</div>
							</aside>
						</div>

						<div className="flex flex-col sm:flex-row gap-4 w-full sm:justify-between mt-6 lg:mt-8">
							<MainBtn onClick={() => setCurrentStep(2)} text="Previous" className="bg-gray-500 !w-full sm:!w-auto hover:bg-gray-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-2 sm:order-1" disabled={isSubmitting} />
							<MainBtn type="submit" text={isSubmitting ? "Submitting..." : "Book"} className={`bg-blue-500 !w-full sm:!w-auto !rounded-lg hover:bg-blue-600 text-white px-6 lg:px-8 py-3 lg:py-4 font-semibold text-base lg:text-lg order-1 sm:order-2 ${isSubmitting ? "opacity-60 cursor-not-allowed" : ""}`} disabled={isSubmitting} />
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

			{/* Surcharge Info Modal */}
			{showSurchargeInfo && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowSurchargeInfo(false)}>
					<div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
						<div className="flex items-start justify-between mb-4">
							<div className="flex items-center gap-2">
								<div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">i</div>
								<h3 className="text-lg font-bold text-gray-900">Additional Time Surcharge</h3>
							</div>
							<button onClick={() => setShowSurchargeInfo(false)} className="text-gray-400 hover:text-gray-600 transition-colors" aria-label="Close modal">
								<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
								</svg>
							</button>
						</div>
						<p className="text-gray-700 text-sm leading-relaxed mb-6">Any additional time required on the day will incur a 25% surcharge.</p>
						<button onClick={() => setShowSurchargeInfo(false)} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors">
							Got it
						</button>
					</div>
				</div>
			)}
		</div>
	);
}

export default HomeRemovals;
