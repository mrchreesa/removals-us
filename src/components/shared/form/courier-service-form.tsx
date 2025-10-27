"use client";

import React, { useState, useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { MovingCategoriesData, FloorOptions } from "@/data/moving-items-seed";
import MainBtn from "../button/main-btn";
import { FiSearch, FiPlus, FiMinus, FiX } from "react-icons/fi";
import { useLocationContext } from "@/contexts/LocationContext";
import { strapiBookingService } from "@/services/strapi-booking.service";
import LocationStep from "./location-step";

interface SelectedItem {
	category: string;
	item: string;
	quantity: number;
	dimensions?: {
		width: number;
		height: number;
		depth: number;
		unit: string;
	};
	weight?: {
		value: number;
		unit: string;
	};
}

interface CustomItemModal {
	name: string;
	width: string;
	height: string;
	depth: string;
	dimensionUnit: string;
	weight: string;
	weightUnit: string;
	quantity: number;
}

type FormData = {
	selectedItems: SelectedItem[];
	customItem: string;
	pickupLocation: string;
	pickupFloor: string;
	deliveryLocation: string;
	deliveryFloor: string;
	pickupLiftAvailable: boolean;
	deliveryLiftAvailable: boolean;
	movingDate: string;
	movingTime: string;
	specialInstructions: string;
	name: string;
	email: string;
	phone: string;
	parkingAvailable: boolean;
	parkingDistance: number;
	additionalHelp: boolean;
};

interface PricingItem {
	"Category": string;
	"Item": string;
	"Price (ex VAT)": number;
}

const CourierServiceForm: React.FC = () => {
	const { locationState, setPickupAddress, setDropoffAddress, setPickupFloor, setDropoffFloor } = useLocationContext();

	const [currentStep, setCurrentStep] = useState(1);
	const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
	const [activeCategory, setActiveCategory] = useState<string>(MovingCategoriesData[0]?.name || "");
	const [customItem, setCustomItem] = useState("");
	const [searchResults, setSearchResults] = useState<{ category: string; item: string }[]>([]);
	const [showSearchResults, setShowSearchResults] = useState(false);
	const [showCustomItemModal, setShowCustomItemModal] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
	const [pricingData, setPricingData] = useState<PricingItem[]>([]);
	const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

	const {
		handleSubmit,
		control,
		formState: { errors },
		setValue,
		watch,
	} = useForm<FormData>({
		defaultValues: {
			selectedItems: [],
			customItem: "",
			pickupLocation: locationState.pickupAddress,
			pickupFloor: locationState.pickupFloor || "Ground",
			deliveryLocation: locationState.dropoffAddress,
			deliveryFloor: locationState.dropoffFloor || "Ground",
			pickupLiftAvailable: false,
			deliveryLiftAvailable: false,
			movingDate: "",
			movingTime: "",
			specialInstructions: "",
			name: "",
			email: "",
			phone: "",
			parkingAvailable: true,
			parkingDistance: 20,
			additionalHelp: false,
		},
	});

	// Load pricing data
	useEffect(() => {
		fetch("/items.json")
			.then((response) => response.json())
			.then((data: PricingItem[]) => setPricingData(data))
			.catch((error) => console.error("Error loading pricing data:", error));
	}, []);

	// Update form values when global state changes
	useEffect(() => {
		setValue("pickupLocation", locationState.pickupAddress);
		setValue("deliveryLocation", locationState.dropoffAddress);
		setValue("pickupFloor", locationState.pickupFloor || "Ground");
		setValue("deliveryFloor", locationState.dropoffFloor || "Ground");
	}, [locationState, setValue]);

	const {
		handleSubmit: handleCustomItemSubmit,
		control: customItemControl,
		formState: { errors: customItemErrors },
		reset: resetCustomItemForm,
	} = useForm<CustomItemModal>({
		defaultValues: {
			name: "",
			width: "",
			height: "",
			depth: "",
			dimensionUnit: "cm",
			weight: "",
			weightUnit: "kg",
			quantity: 1,
		},
	});

	// Pricing helper functions
	const getItemPrice = (item: string): number => {
		const pricingItem = pricingData.find((p) => p.Item === item);
		return pricingItem ? pricingItem["Price (ex VAT)"] : 0;
	};

	// Calculate total price for an item with distance-based discounting
	// Under 30 miles: after 1st item, remaining are half price (excluding boxes). 30+ miles or unknown distance: no discount
	const calculateItemTotal = (selectedItem: SelectedItem): number => {
		const basePrice = getItemPrice(selectedItem.item);
		const quantity = selectedItem.quantity;
		const isBox = selectedItem.category.toLowerCase().includes("box") || selectedItem.item.toLowerCase().includes("box");
		const distance = locationState.routeDistance;
		const applyUnderThirtyDiscount = typeof distance === "number" && distance > 0 && distance < 30;

		// Boxes are never discounted
		if (isBox) {
			return basePrice * quantity;
		}

		// Apply discount only if distance is known and under 30 miles
		if (applyUnderThirtyDiscount) {
			if (quantity <= 1) {
				return basePrice * quantity;
			}
			const firstItemTotal = basePrice; // first item at full price
			const remainingItems = quantity - 1;
			const remainingTotal = (basePrice / 2) * remainingItems; // remaining at 50%
			return firstItemTotal + remainingTotal;
		}

		// 30+ miles or unknown distance: no discount
		return basePrice * quantity;
	};

	// Get floor percentage based on floor value and lift availability
	// If lift is available, use 10% flat charge, otherwise use the floor-specific percentage
	const getFloorPercentage = (floor: string, liftAvailable: boolean): number => {
		// If lift is available and floor is not ground, always return 10%
		if (liftAvailable && floor !== "Ground") {
			return 10;
		}

		// Otherwise, use the standard floor charges
		const floorMap: { [key: string]: number } = {
			"Ground": 0,
			"1st floor": 15,
			"2nd floor": 30,
			"3rd floor": 45,
			"4th floor": 55,
			"5th floor": 65,
		};
		return floorMap[floor] || 0;
	};

	// Calculate distance-based charge
	const calculateDistanceCharge = (): number => {
		const distance = locationState.routeDistance || 0;
		if (distance === 0) return 0;

		let charge = 0;

		charge = distance * 0.25;

		return charge;
	};

	// Calculate parking charge
	const calculateParkingCharge = (): number => {
		const parkingAvailable = watch("parkingAvailable");
		const parkingDistance = watch("parkingDistance");

		// If parking is available (up to 20m), no charge
		if (parkingAvailable) {
			return 0;
		}

		// First 20m are free, charge for distance beyond that
		const chargeableDistance = Math.max(0, parkingDistance - 20);

		// Each 10m = 10% charge
		const percentageCharge = (chargeableDistance / 10) * 10;

		// Calculate base subtotal (items + floor charges)
		const baseSubtotal = selectedItems.reduce((total, item) => {
			return total + calculateItemTotal(item);
		}, 0);

		const pickupFloor = watch("pickupFloor") || "Ground";
		const deliveryFloor = watch("deliveryFloor") || "Ground";
		const pickupLiftAvailable = watch("pickupLiftAvailable") || false;
		const deliveryLiftAvailable = watch("deliveryLiftAvailable") || false;
		const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
		const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
		const pickupFloorCharge = (baseSubtotal * pickupFloorPercentage) / 100;
		const deliveryFloorCharge = (baseSubtotal * deliveryFloorPercentage) / 100;

		const subtotalWithFloors = baseSubtotal + pickupFloorCharge + deliveryFloorCharge;

		return (subtotalWithFloors * percentageCharge) / 100;
	};

	// Calculate date-based surcharge (same day or next day)
	const calculateDateSurcharge = (): { charge: number; percentage: number; label: string } => {
		const movingDate = watch("movingDate");

		if (!movingDate) {
			return { charge: 0, percentage: 0, label: "" };
		}

		const today = new Date();
		today.setHours(0, 0, 0, 0);

		const selectedDate = new Date(movingDate);
		selectedDate.setHours(0, 0, 0, 0);

		const tomorrow = new Date(today);
		tomorrow.setDate(tomorrow.getDate() + 1);

		// Calculate base subtotal (items + floor charges + distance + parking)
		const baseSubtotal = selectedItems.reduce((total, item) => {
			return total + calculateItemTotal(item);
		}, 0);

		const pickupFloor = watch("pickupFloor") || "Ground";
		const deliveryFloor = watch("deliveryFloor") || "Ground";
		const pickupLiftAvailable = watch("pickupLiftAvailable") || false;
		const deliveryLiftAvailable = watch("deliveryLiftAvailable") || false;
		const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
		const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
		const pickupFloorCharge = (baseSubtotal * pickupFloorPercentage) / 100;
		const deliveryFloorCharge = (baseSubtotal * deliveryFloorPercentage) / 100;
		const distanceCharge = calculateDistanceCharge();
		const parkingCharge = calculateParkingCharge();

		const subtotalBeforeDateSurcharge = baseSubtotal + pickupFloorCharge + deliveryFloorCharge + distanceCharge + parkingCharge;

		// Check if same day (today)
		if (selectedDate.getTime() === today.getTime()) {
			return {
				charge: subtotalBeforeDateSurcharge * 0.5, // 50% surcharge
				percentage: 50,
				label: "Same Day Booking",
			};
		}

		// Check if next day (tomorrow)
		if (selectedDate.getTime() === tomorrow.getTime()) {
			return {
				charge: subtotalBeforeDateSurcharge * 0.25, // 25% surcharge
				percentage: 25,
				label: "Next Day Booking",
			};
		}

		return { charge: 0, percentage: 0, label: "" };
	};

	// Calculate additional help charge (25% of subtotal before this charge)
	const calculateAdditionalHelpCharge = (): number => {
		const additionalHelp = watch("additionalHelp");

		if (!additionalHelp) {
			return 0;
		}

		// Calculate base subtotal (items + floor charges + distance + parking + date surcharge)
		const baseSubtotal = selectedItems.reduce((total, item) => {
			return total + calculateItemTotal(item);
		}, 0);

		const pickupFloor = watch("pickupFloor") || "Ground";
		const deliveryFloor = watch("deliveryFloor") || "Ground";
		const pickupLiftAvailable = watch("pickupLiftAvailable") || false;
		const deliveryLiftAvailable = watch("deliveryLiftAvailable") || false;
		const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
		const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
		const pickupFloorCharge = (baseSubtotal * pickupFloorPercentage) / 100;
		const deliveryFloorCharge = (baseSubtotal * deliveryFloorPercentage) / 100;
		const distanceCharge = calculateDistanceCharge();
		const parkingCharge = calculateParkingCharge();
		const dateSurcharge = calculateDateSurcharge();

		const subtotalBeforeHelp = baseSubtotal + pickupFloorCharge + deliveryFloorCharge + distanceCharge + parkingCharge + dateSurcharge.charge;

		return subtotalBeforeHelp * 0.25; // 25% charge
	};

	const calculateSubtotal = (): number => {
		// Calculate base subtotal from items with quantity-based pricing
		const baseSubtotal = selectedItems.reduce((total, item) => {
			return total + calculateItemTotal(item);
		}, 0);

		// Get current floor values and lift availability
		const pickupFloor = watch("pickupFloor") || "Ground";
		const deliveryFloor = watch("deliveryFloor") || "Ground";
		const pickupLiftAvailable = watch("pickupLiftAvailable") || false;
		const deliveryLiftAvailable = watch("deliveryLiftAvailable") || false;

		// Calculate floor charges (will be 10% if lift available, otherwise standard percentages)
		const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
		const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);

		// Apply floor charges to base subtotal
		const pickupFloorCharge = (baseSubtotal * pickupFloorPercentage) / 100;
		const deliveryFloorCharge = (baseSubtotal * deliveryFloorPercentage) / 100;

		// Calculate distance charge
		const distanceCharge = calculateDistanceCharge();

		// Calculate parking charge
		const parkingCharge = calculateParkingCharge();

		// Calculate date-based surcharge
		const dateSurcharge = calculateDateSurcharge();

		// Calculate additional help charge
		const additionalHelpCharge = calculateAdditionalHelpCharge();

		// Return total with all charges including additional help
		return baseSubtotal + pickupFloorCharge + deliveryFloorCharge + distanceCharge + parkingCharge + dateSurcharge.charge + additionalHelpCharge;
	};

	// Search functionality
	const handleSearchChange = (value: string) => {
		setCustomItem(value);

		if (value.trim().length === 0) {
			setSearchResults([]);
			setShowSearchResults(false);
			return;
		}

		if (value.trim().length < 2) {
			return;
		}

		// Search through all items in all categories
		const results: { category: string; item: string }[] = [];
		MovingCategoriesData.forEach((category) => {
			if (category.items) {
				category.items.forEach((item) => {
					if (item.toLowerCase().includes(value.toLowerCase())) {
						results.push({ category: category.name, item });
					}
				});
			}
		});

		setSearchResults(results);
		setShowSearchResults(true); // Always show dropdown for searches with 2+ characters
	};

	const addItem = (category: string, item: string) => {
		const existingIndex = selectedItems.findIndex((selected) => selected.category === category && selected.item === item);

		if (existingIndex >= 0) {
			const updated = [...selectedItems];
			updated[existingIndex].quantity += 1;
			setSelectedItems(updated);
		} else {
			setSelectedItems([...selectedItems, { category, item, quantity: 1 }]);
		}
	};

	const addItemFromSearch = (category: string, item: string) => {
		addItem(category, item);
		setCustomItem("");
		setSearchResults([]);
		setShowSearchResults(false);
	};

	const removeItem = (index: number) => {
		const updated = selectedItems.filter((_, i) => i !== index);
		setSelectedItems(updated);
	};

	const updateQuantity = (index: number, quantity: number) => {
		if (quantity <= 0) {
			removeItem(index);
			return;
		}

		const updated = [...selectedItems];
		updated[index].quantity = quantity;
		setSelectedItems(updated);
	};

	const addCustomItem = () => {
		setShowCustomItemModal(true);
	};

	const handleCustomItemModalSubmit = (data: CustomItemModal) => {
		const newItem: SelectedItem = {
			category: "Custom",
			item: data.name,
			quantity: data.quantity,
			dimensions:
				data.width && data.height && data.depth
					? {
							width: parseFloat(data.width),
							height: parseFloat(data.height),
							depth: parseFloat(data.depth),
							unit: data.dimensionUnit,
					  }
					: undefined,
			weight: data.weight
				? {
						value: parseFloat(data.weight),
						unit: data.weightUnit,
				  }
				: undefined,
		};

		setSelectedItems([...selectedItems, newItem]);
		setShowCustomItemModal(false);
		resetCustomItemForm();
	};

	const closeCustomItemModal = () => {
		setShowCustomItemModal(false);
		resetCustomItemForm();
	};

	const onSubmit = async (data: FormData) => {
		setIsSubmitting(true);
		setSubmitStatus(null);

		try {
			// Calculate all pricing components
			const itemsSubtotal = selectedItems.reduce((total, item) => {
				return total + calculateItemTotal(item);
			}, 0);

			const pickupFloor = data.pickupFloor || "Ground";
			const deliveryFloor = data.deliveryFloor || "Ground";
			const pickupLiftAvailable = data.pickupLiftAvailable || false;
			const deliveryLiftAvailable = data.deliveryLiftAvailable || false;

			const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
			const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
			const pickupFloorCharge = (itemsSubtotal * pickupFloorPercentage) / 100;
			const deliveryFloorCharge = (itemsSubtotal * deliveryFloorPercentage) / 100;
			const floorCharges = pickupFloorCharge + deliveryFloorCharge;

			const distanceCharge = calculateDistanceCharge();
			const parkingCharge = calculateParkingCharge();
			const dateSurchargeData = calculateDateSurcharge();
			const additionalHelpCharge = calculateAdditionalHelpCharge();
			const totalAmount = calculateSubtotal();

			const result = await strapiBookingService.createCourierBooking({
				name: data.name,
				email: data.email,
				phone: data.phone,
				pickupLocation: data.pickupLocation,
				pickupFloor: data.pickupFloor,
				deliveryLocation: data.deliveryLocation,
				deliveryFloor: data.deliveryFloor,
				pickupLiftAvailable: data.pickupLiftAvailable,
				deliveryLiftAvailable: data.deliveryLiftAvailable,
				selectedItems: selectedItems,
				movingDate: data.movingDate,
				movingTime: data.movingTime,
				specialInstructions: data.specialInstructions,
				parkingAvailable: data.parkingAvailable,
				parkingDistance: data.parkingDistance,
				additionalHelp: data.additionalHelp,
				totalAmount: totalAmount,
				itemsSubtotal: itemsSubtotal,
				floorCharges: floorCharges,
				distanceCharge: distanceCharge,
				parkingCharge: parkingCharge,
				dateSurcharge: dateSurchargeData.charge,
				additionalHelpCharge: additionalHelpCharge,
				routeDistance: locationState.routeDistance,
			});

			if (result.success) {
				try {
					// Create detailed line items for Stripe checkout
					const stripeLineItems = [];

					// Add service description with addresses
					const serviceDescription = `Pickup: ${data.pickupLocation}\n Delivery: ${data.deliveryLocation}`;

					// Add individual items
					selectedItems.forEach((item) => {
						const itemPrice = calculateItemTotal(item);
						stripeLineItems.push({
							name: `${item.item} (${item.category})`,
							amount: Math.round(itemPrice * 100), // pence
							quantity: item.quantity,
							description: serviceDescription,
						});
					});

					// Add additional charges as separate line items if they exist
					if (floorCharges > 0) {
						stripeLineItems.push({
							name: "Floor Charges",
							amount: Math.round(floorCharges * 100),
							quantity: 1,
							description: `Pickup Floor: ${data.pickupFloor || "Ground"}, Delivery Floor: ${data.deliveryFloor || "Ground"}`,
						});
					}

					if (distanceCharge > 0) {
						stripeLineItems.push({
							name: "Distance Charge",
							amount: Math.round(distanceCharge * 100),
							quantity: 1,
							description: `Route distance: ${locationState.routeDistance?.toFixed(1)} miles`,
						});
					}

					if (parkingCharge > 0) {
						stripeLineItems.push({
							name: "Parking Distance Charge",
							amount: Math.round(parkingCharge * 100),
							quantity: 1,
							description: `Parking distance: ${data.parkingDistance}m`,
						});
					}

					if (dateSurchargeData.charge > 0) {
						stripeLineItems.push({
							name: "Date Surcharge",
							amount: Math.round(dateSurchargeData.charge * 100),
							quantity: 1,
							description: "Same-day or next-day booking",
						});
					}

					if (additionalHelpCharge > 0) {
						stripeLineItems.push({
							name: "Additional Helper",
							amount: Math.round(additionalHelpCharge * 100),
							quantity: 1,
							description: "Extra helper for assistance",
						});
					}

					const checkoutRes = await fetch("/api/checkout", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							lineItems: stripeLineItems,
							metadata: {
								service: "courier",
								bookingId: String((result as any).data?.documentId || (result as any).data?.id || ""),
								pickupLocation: data.pickupLocation,
								deliveryLocation: data.deliveryLocation,
							},
							customer_email: data.email,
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

	const nextStep = () => {
		if (currentStep < 3) {
			setCurrentStep(currentStep + 1);
		}
	};

	const prevStep = () => {
		if (currentStep > 1) {
			setCurrentStep(currentStep - 1);
		}
	};

	const activeCategoryObj = MovingCategoriesData.find((cat) => cat.name === activeCategory);

	return (
		<div className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
			<form onSubmit={handleSubmit(onSubmit)} noValidate>
				{/* Step 1: What are you moving? */}
				{currentStep === 1 && (
					<div className="space-y-6 lg:space-y-8 w-full">
						<div className="text-center lg:text-left">
							<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Which item do you need to deliver?</h2>
							<p className="text-gray-600 text-sm sm:text-base">Select items from categories or search for specific items</p>
						</div>

						{/* Layout: Left categories, Center content, Right selected items */}
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 justify-center w-full">
							{/* Categories */}
							<aside className="lg:col-span-3">
								<div className="bg-white border-2 border-gray-200 rounded-2xl py-4 lg:py-6 px-2 lg:px-4">
									<h3 className="text-lg font-semibold text-gray-900 mb-4 text-center lg:text-left">Categories</h3>
									<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-3 lg:gap-4">
										{MovingCategoriesData.map((category, index) => {
											const isActive = category.name === activeCategory;
											return (
												<button
													key={index}
													type="button"
													className={`category-button flex flex-col items-center text-center gap-2 p-1 rounded-xl  transition-all duration-200 hover:shadow-lg hover:scale-105 ${isActive ? "bg-blue-50 border-blue-500 shadow-md" : "bg-white border-gray-200 hover:bg-blue-50 hover:border-blue-300"}`}
													onClick={() => setActiveCategory(category.name)}
													ref={(el) => {
														buttonRefs.current[category.name] = el;
													}}
												>
													<span>{category.icon}</span>
													<span className={`font-medium leading-tight text-sm lg:text-base transition-colors duration-200 ${isActive ? "text-blue-700" : "text-gray-700 hover:text-blue-600"}`}>{category.name}</span>
												</button>
											);
										})}
									</div>
								</div>
							</aside>

							{/* Search + Items list */}
							<section className="lg:col-span-6">
								{/* Search Input */}
								<div className=" relative">
									<input
										type="text"
										className="w-full pl-12 pr-4 py-3 lg:py-4 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all text-gray-700 text-sm lg:text-base"
										style={{ borderColor: "#cfe8ff", boxShadow: "0 0 0 0 rgba(0,0,0,0)", outline: "none" }}
										placeholder="Search to add new items..."
										value={customItem}
										onChange={(e) => handleSearchChange(e.target.value)}
										onBlur={() => {
											setTimeout(() => setShowSearchResults(false), 200);
										}}
										onFocus={() => {
											if (searchResults.length > 0) setShowSearchResults(true);
										}}
									/>
									<FiSearch className="absolute right-4 top-6.5 -translate-y-1/2 w-5 h-5" style={{ color: "#0984e3" }} />

									{/* Search Results Dropdown */}
									{showSearchResults && searchResults.length > 0 && (
										<div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-lg z-50 max-h-64 overflow-y-auto">
											<div className="p-2">
												<p className="text-sm text-gray-500 px-3 py-2 border-b border-gray-100">Found {searchResults.length} item(s)</p>
												{searchResults.map((result, index) => {
													const selectedItem = selectedItems.find((selected) => selected.category === result.category && selected.item === result.item);

													return (
														<div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
															<div className="flex items-center gap-3">
																<span className="text-gray-800 font-medium">{result.item}</span>
																<span className="text-sm px-2 py-1 rounded-full" style={{ color: "#0984e3", background: "#e8f3ff" }}>
																	{result.category}
																</span>
															</div>

															{selectedItem ? (
																<div className="quantity-controls ">
																	<button
																		type="button"
																		className="qty-btn"
																		onMouseDown={(e) => {
																			e.preventDefault();
																			const itemIndex = selectedItems.findIndex((selected) => selected.category === result.category && selected.item === result.item);
																			updateQuantity(itemIndex, selectedItem.quantity - 1);
																		}}
																	>
																		<FiMinus />
																	</button>
																	<span className="quantity">{selectedItem.quantity}</span>
																	<button
																		type="button"
																		className="qty-btn"
																		onMouseDown={(e) => {
																			e.preventDefault();
																			const itemIndex = selectedItems.findIndex((selected) => selected.category === result.category && selected.item === result.item);
																			updateQuantity(itemIndex, selectedItem.quantity + 1);
																		}}
																	>
																		<FiPlus />
																	</button>
																</div>
															) : (
																<button type="button" className="qty-btn !px-5 !py-3 " onMouseDown={() => addItemFromSearch(result.category, result.item)}>
																	Add
																</button>
															)}
														</div>
													);
												})}
											</div>
										</div>
									)}

									{/* No Results */}
									{showSearchResults && searchResults.length === 0 && customItem.trim().length >= 2 && (
										<div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-lg z-50">
											<div className="p-4 text-center">
												<p className="text-gray-500 mb-2">No items found for "{customItem}"</p>
												<p className="text-gray-600 font-medium">Please give us a call for a quick estimation</p>
											</div>
										</div>
									)}
								</div>

								<p className="text-gray-600 mb-1 lg:mb-4 text-sm lg:text-sm">Or quickly add from list of popular items below:</p>

								{/* Items for active category */}
								<div className="space-y-2 lg:space-y-3 h-[70vh] overflow-y-auto">
									{activeCategoryObj?.items?.map((item, idx) => {
										const selectedItem = selectedItems.find((selected) => selected.category === activeCategory && selected.item === item);

										return (
											<div key={idx} className="flex items-center justify-between bg-white border-2 border-gray-200 rounded-xl px-3 lg:px-4 py-2.5 hover:shadow-md transition-all">
												<span className="font-semibold text-gray-800 text-sm lg:text-base">{item}</span>

												{selectedItem ? (
													<div className="flex items-center gap-2">
														<div className="quantity-controls">
															<button
																type="button"
																className="qty-btn"
																onClick={() => {
																	const index = selectedItems.findIndex((selected) => selected.category === activeCategory && selected.item === item);
																	updateQuantity(index, selectedItem.quantity - 1);
																}}
															>
																<FiMinus />
															</button>
															<span className="quantity">{selectedItem.quantity}</span>
															<button
																type="button"
																className="qty-btn"
																onClick={() => {
																	const index = selectedItems.findIndex((selected) => selected.category === activeCategory && selected.item === item);
																	updateQuantity(index, selectedItem.quantity + 1);
																}}
															>
																<FiPlus />
															</button>
														</div>
													</div>
												) : (
													<button type="button" className="qty-btn !px-10 md:!px-5 !py-3 !text-sm" onClick={() => addItem(activeCategory, item)}>
														Add
													</button>
												)}
											</div>
										);
									})}
								</div>

								{/* Continue */}
								<div className="flex justify-center mt-6 lg:mt-8 hidden md:flex">
									<MainBtn onClick={nextStep} text="Continue" className={`primary w-full sm:w-auto px-8 lg:px-12 py-3 lg:py-4 text-base lg:text-lg ${selectedItems.length === 0 ? "opacity-60 pointer-events-none" : ""}`} disabled={selectedItems.length === 0} />
								</div>
							</section>

							{/* Selected Items Sidebar */}
							<aside className="lg:col-span-3 order-last h-full">
								<div className="selected-items-sidebar">
									<div className="sidebar-header">
										<div className="sidebar-title">
											<h5>Selected Items</h5>
											<span className="items-count">{selectedItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
										</div>
									</div>

									{selectedItems.length === 0 ? (
										<div className="empty-state">
											<div className="empty-icon">📦</div>
											<h6>No items selected</h6>
											<p>Start adding items from the categories to see them here</p>
										</div>
									) : (
										<>
											<div className="selected-items-list">
												{selectedItems.map((selectedItem, index) => {
													const itemTotal = calculateItemTotal(selectedItem);
													return (
														<div key={index} className="selected-item w-full flex items-center justify-between">
															<h6 className="item-name flex-1">{selectedItem.item}</h6>
															<div className="flex items-center justify-between">
																<div className="quantity-controls">
																	<button type="button" className="qty-btn" onClick={() => updateQuantity(index, selectedItem.quantity - 1)}>
																		<FiMinus />
																	</button>
																	<span className="quantity">{selectedItem.quantity}</span>
																	<button type="button" className="qty-btn" onClick={() => updateQuantity(index, selectedItem.quantity + 1)}>
																		<FiPlus />
																	</button>
																</div>
															</div>
														</div>
													);
												})}
											</div>

											<div className="sidebar-footer">
												{(() => {
													const distance = locationState.routeDistance || 0;
													const discountApplied = distance > 0 && distance < 30;
													return (
														<div className="subtotal-row">
															<span className="subtotal-label">Subtotal</span>
															<span className="subtotal-amount">
																£
																{selectedItems
																	.reduce((total, item) => {
																		return total + calculateItemTotal(item);
																	}, 0)
																	.toFixed(2)}
															</span>
														</div>
													);
												})()}
												<p className="!text-xs text-gray-500 mt-2 mb-0">{locationState.routeDistance && locationState.routeDistance > 0 ? `Distance: ${locationState.routeDistance} mi. Floor and mileage charges added in the final step.` : "Enter pickup and delivery addresses to determine any distance discounts. Floor and mileage charges are added in the final step."}</p>
											</div>
										</>
									)}
								</div>
							</aside>
						</div>
						{/* Continue */}
						<div className="flex justify-center w-full mt-6 lg:mt-8 md:hidden">
							<MainBtn onClick={nextStep} text="Continue" className={`primary !w-[80vw] md:w-auto px-8 lg:px-12 py-3 lg:py-4 text-base lg:text-lg ${selectedItems.length === 0 ? "opacity-60 pointer-events-none" : ""}`} disabled={selectedItems.length === 0} />
						</div>
					</div>
				)}

				{/* Step 2: Where are you moving from and to? */}
				{currentStep === 2 && (
					<LocationStep
						pickupLocation={watch("pickupLocation")}
						pickupFloor={watch("pickupFloor")}
						deliveryLocation={watch("deliveryLocation")}
						deliveryFloor={watch("deliveryFloor")}
						pickupLiftAvailable={watch("pickupLiftAvailable")}
						deliveryLiftAvailable={watch("deliveryLiftAvailable")}
						onPickupLocationChange={(value) => {
							setValue("pickupLocation", value);
							setPickupAddress(value);
						}}
						onPickupFloorChange={(value) => {
							setValue("pickupFloor", value);
							setPickupFloor(value);
							// Reset lift availability when floor changes to Ground
							if (value === "Ground") {
								setValue("pickupLiftAvailable", false);
							}
						}}
						onDeliveryLocationChange={(value) => {
							setValue("deliveryLocation", value);
							setDropoffAddress(value);
						}}
						onDeliveryFloorChange={(value) => {
							setValue("deliveryFloor", value);
							setDropoffFloor(value);
							// Reset lift availability when floor changes to Ground
							if (value === "Ground") {
								setValue("deliveryLiftAvailable", false);
							}
						}}
						onPickupLiftAvailableChange={(value) => {
							setValue("pickupLiftAvailable", value);
						}}
						onDeliveryLiftAvailableChange={(value) => {
							setValue("deliveryLiftAvailable", value);
						}}
						onPrevious={prevStep}
						onNext={nextStep}
						errors={{
							pickupLocation: errors.pickupLocation?.message,
							deliveryLocation: errors.deliveryLocation?.message,
							pickupFloor: errors.pickupFloor?.message,
							deliveryFloor: errors.deliveryFloor?.message,
						}}
					/>
				)}

				{/* Step 3: Contact & Additional Details */}
				{currentStep === 3 && (
					<div className="space-y-6 lg:space-y-8">
						<div className="text-center lg:text-left">
							<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Contact & Moving Details</h2>
							<p className="text-gray-600 text-sm sm:text-base">Provide your contact information and preferences</p>
						</div>

						{/* Layout: Left contact form, Right selected items */}
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
							{/* Contact Form */}
							<div className="lg:col-span-9">
								<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-gray-300/30 transition-all duration-300">
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
											<Controller name="name" control={control} rules={{ required: "Name is required" }} render={({ field }) => <input {...field} className="w-full px-4 text-gray-800 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="text" placeholder="Your full name" />} />
											{errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
										</div>

										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
											<Controller
												name="email"
												control={control}
												rules={{
													required: "Email is required",
													pattern: {
														value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
														message: "Invalid email address",
													},
												}}
												render={({ field }) => <input {...field} className="w-full px-4 text-gray-800 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="email" placeholder="your.email@example.com" />}
											/>
											{errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
										</div>

										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
											<Controller name="phone" control={control} rules={{ required: "Phone number is required" }} render={({ field }) => <input {...field} className="w-full px-4 py-3 text-gray-800 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="tel" placeholder="+44 7XXX XXXXXX" />} />
											{errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
										</div>

										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">
												Preferred Moving Date
												<span className="ml-2 text-xs font-normal text-gray-500">(3-5 days collection to delivery)</span>
											</label>
											<Controller name="movingDate" control={control} rules={{ required: "Moving date is required" }} render={({ field }) => <input {...field} className="w-full text-gray-800 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="date" />} />
											{errors.movingDate && <p className="mt-1 text-sm text-red-600">{errors.movingDate.message}</p>}
										</div>

										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
											<Controller
												name="movingTime"
												control={control}
												render={({ field }) => (
													<select className="w-full text-gray-800 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" {...field}>
														<option value="">Select time</option>
														<option value="morning">Morning (8AM - 12PM)</option>
														<option value="afternoon">Afternoon (12PM - 5PM)</option>
														<option value="evening">Evening (5PM - 8PM)</option>
														<option value="flexible">Flexible</option>
													</select>
												)}
											/>
										</div>

										{/* Parking Options */}
										<div className="md:col-span-1">
											<label className="block text-sm font-medium text-gray-700 mb-2">
												Parking Distance from Entrance
												<span className="ml-2 text-xs font-normal text-green-600">(First 20m free)</span>
											</label>
											<Controller
												name="parkingDistance"
												control={control}
												render={({ field }) => {
													const chargeableDistance = Math.max(0, field.value - 20);
													const percentageCharge = (chargeableDistance / 10) * 10;
													const isFree = field.value <= 20;

													return (
														<div className="relative p-2 bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg border-2 border-gray-200">
															<div className="flex items-center justify-between mb-2">
																<div className="flex items-center gap-2">
																	<span className="text-sm font-bold text-gray-800">{field.value}m</span>
																	{isFree && (
																		<div className="flex w-full justify-center">
																			<div className="px-1 py-0.3 bg-green-100 text-green-700 rounded-full text-xs font-semibold  flex items-center gap-1">
																				<svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
																					<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
																				</svg>
																				Free
																			</div>
																		</div>
																	)}
																</div>
																{!isFree && <span className="text-xs text-gray-600">+{chargeableDistance}m charged</span>}
															</div>

															<div className="relative">
																<input
																	type="range"
																	min="0"
																	max="200"
																	step="10"
																	value={field.value}
																	onChange={(e) => {
																		const value = parseInt(e.target.value);
																		field.onChange(value);
																		setValue("parkingAvailable", value <= 20);
																	}}
																	className="w-full h-1.5 rounded-lg appearance-none cursor-pointer parking-slider"
																	style={{
																		background: `linear-gradient(to right, 
																			#10b981 0%, 
																			#10b981 ${(30 / 200) * 100}%, 
																			#fbbf24 ${(30 / 200) * 100}%, 
																			#fbbf24 ${(100 / 200) * 100}%, 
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
													);
												}}
											/>
										</div>

										{/* Additional Help Option */}
										<div className="md:col-span-1">
											<label className="block text-sm font-medium text-gray-700 mb-2">Additional Help</label>
											<Controller
												name="additionalHelp"
												control={control}
												render={({ field }) => (
													<div className="relative p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-1 border-gray-200 hover:border-blue-400 transition-all duration-200">
														<label className="flex items-center cursor-pointer group">
															<div className="relative">
																<input type="checkbox" checked={field.value} onChange={(e) => field.onChange(e.target.checked)} className="sr-only" />
																<div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${field.value ? "bg-blue-600 border-blue-600" : "bg-white border-gray-300 group-hover:border-blue-400"}`}>
																	{field.value && (
																		<svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
																			<path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
																		</svg>
																	)}
																</div>
															</div>
															<div className="mt-2">
																<span className="text-sm font-semibold text-gray-900">Additional Helper (+1 man)</span>
																<p className="!text-sm text-gray-600 mt-0.5 mb-0">Extra assistance for your move</p>
															</div>
														</label>
													</div>
												)}
											/>
										</div>

										<div className="md:col-span-2">
											<label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
											<Controller name="specialInstructions" control={control} render={({ field }) => <textarea {...field} className="w-full px-4 py-3 text-gray-800 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200 resize-none" rows={4} placeholder="Any special instructions for pickup or delivery..." />} />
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

							{/* Selected Items Sidebar */}
							<aside className="lg:col-span-3">
								<div className="selected-items-sidebar sticky top-6">
									<div className="sidebar-header">
										<div className="sidebar-title">
											<h5>Order Summary</h5>
											<span className="items-count">{selectedItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
										</div>
									</div>

									<div className="selected-items-list max-h-96 overflow-y-auto">
										{selectedItems.map((selectedItem, index) => {
											const itemTotal = calculateItemTotal(selectedItem);
											return (
												<div key={index} className="selected-item">
													<div className="flex items-start justify-between mb-1 ml-1">
														<h6 className="item-name flex-1 text-sm">{selectedItem.item}</h6>
														<span className="text-sm font-semibold text-gray-700">£{itemTotal.toFixed(2)}</span>
													</div>
													<div className="flex items-center justify-between">
														<span className="text-xs text-gray-500">Qty: {selectedItem.quantity}</span>
													</div>
												</div>
											);
										})}
									</div>

									<div className="sidebar-footer">
										{/* Items Subtotal */}
										<div className="mb-2 pb-2 border-b border-gray-200">
											<div className="flex justify-between text-xs text-gray-600">
												<span className="font-medium">Items Subtotal</span>
												<span className="font-medium">
													£
													{selectedItems
														.reduce((total, item) => {
															return total + calculateItemTotal(item);
														}, 0)
														.toFixed(2)}
												</span>
											</div>
										</div>

										{/* Distance charge if available */}
										{locationState.routeDistance && locationState.routeDistance > 0 && (
											<div className="mb-2 pb-2 border-b border-gray-200">
												<div className="flex justify-between text-xs text-gray-600 mb-1">
													<span>Distance ({locationState.routeDistance} mi)</span>
													<span>£{calculateDistanceCharge().toFixed(2)}</span>
												</div>
											</div>
										)}
										{/* Floor charges if applicable */}
										{(() => {
											const baseSubtotal = selectedItems.reduce((total, item) => {
												return total + calculateItemTotal(item);
											}, 0);
											const pickupFloor = watch("pickupFloor") || "Ground";
											const deliveryFloor = watch("deliveryFloor") || "Ground";
											const pickupLiftAvailable = watch("pickupLiftAvailable") || false;
											const deliveryLiftAvailable = watch("deliveryLiftAvailable") || false;
											const pickupFloorPercentage = getFloorPercentage(pickupFloor, pickupLiftAvailable);
											const deliveryFloorPercentage = getFloorPercentage(deliveryFloor, deliveryLiftAvailable);
											const pickupFloorCharge = (baseSubtotal * pickupFloorPercentage) / 100;
											const deliveryFloorCharge = (baseSubtotal * deliveryFloorPercentage) / 100;

											return (
												(pickupFloorCharge > 0 || deliveryFloorCharge > 0) && (
													<div className="mb-2 pb-2 border-b border-gray-200">
														{pickupFloorCharge > 0 && (
															<div className="flex justify-between text-xs text-gray-600 mb-1">
																<span>
																	Pickup Floor ({pickupFloor}
																	{pickupLiftAvailable ? " - with lift" : ""})
																</span>
																<span>£{pickupFloorCharge.toFixed(2)}</span>
															</div>
														)}
														{deliveryFloorCharge > 0 && (
															<div className="flex justify-between text-xs text-gray-600 mb-1">
																<span>
																	Delivery Floor ({deliveryFloor}
																	{deliveryLiftAvailable ? " - with lift" : ""})
																</span>
																<span>£{deliveryFloorCharge.toFixed(2)}</span>
															</div>
														)}
													</div>
												)
											);
										})()}
										{/* Parking charge if applicable */}
										{(() => {
											const parkingCharge = calculateParkingCharge();
											const parkingAvailable = watch("parkingAvailable");
											const parkingDistance = watch("parkingDistance");
											const chargeableDistance = Math.max(0, parkingDistance - 20);
											const percentageCharge = (chargeableDistance / 10) * 10;

											return (
												parkingCharge > 0 &&
												!parkingAvailable && (
													<div className="mb-2 pb-2 border-b border-gray-200">
														<div className="flex justify-between text-xs text-gray-600 mb-1">
															<span className="flex items-center gap-1">Parking Distance Charge</span>
															<span>£{parkingCharge.toFixed(2)}</span>
														</div>
													</div>
												)
											);
										})()}
										{/* Date-based surcharge if applicable */}
										{(() => {
											const dateSurcharge = calculateDateSurcharge();

											return (
												dateSurcharge.charge > 0 && (
													<div className="mb-2 pb-2 border-b border-gray-200">
														<div className="flex justify-between text-xs text-gray-600 mb-1">
															<span className="flex items-center gap-1">{dateSurcharge.label}</span>
															<span>£{dateSurcharge.charge.toFixed(2)}</span>
														</div>
													</div>
												)
											);
										})()}
										{/* Additional help charge if applicable */}
										{(() => {
											const additionalHelpCharge = calculateAdditionalHelpCharge();
											const additionalHelp = watch("additionalHelp");

											return (
												additionalHelp &&
												additionalHelpCharge > 0 && (
													<div className="mb-2 pb-2 border-b border-gray-200">
														<div className="flex justify-between text-xs text-gray-600 mb-1">
															<span className="flex items-center gap-1">Additional Helper</span>
															<span>£{additionalHelpCharge.toFixed(2)}</span>
														</div>
													</div>
												)
											);
										})()}
										<div className="subtotal-row">
											<span className="subtotal-label">Total </span>
											<span className="subtotal-amount">£{calculateSubtotal().toFixed(2)}</span>
										</div>
										<p className="text-xs text-gray-500 mt-2 text-center">Final price includes all applicable charges</p>
									</div>
								</div>
							</aside>
						</div>

						<div className="flex flex-col sm:flex-row gap-4 w-full sm:justify-between mt-6 lg:mt-8">
							<MainBtn onClick={prevStep} text="Previous" className="bg-gray-500 !w-full sm:!w-auto hover:bg-gray-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-2 sm:order-1" disabled={isSubmitting} />
							<MainBtn type="submit" text={isSubmitting ? "Submitting..." : "Book"} className={`bg-blue-500 !w-full sm:!w-auto !rounded-lg hover:bg-blue-600 text-white px-6 lg:px-8 py-3 lg:py-4 font-semibold text-base lg:text-lg order-1 sm:order-2 ${isSubmitting ? "opacity-60 cursor-not-allowed" : ""}`} disabled={isSubmitting} />
						</div>
					</div>
				)}

				{/* Progress Indicator */}
				<div className="mt-8">
					<div className="flex items-center justify-center space-x-3 sm:space-x-6 lg:space-x-8">
						<div className={`flex items-center ${currentStep >= 1 ? "text-blue-500" : "text-gray-400"}`}>
							<div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-semibold text-sm sm:text-base ${currentStep > 1 ? "bg-blue-500 text-white" : currentStep === 1 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>1</div>
							<span className="ml-2 font-medium text-xs sm:text-sm lg:text-base hidden sm:inline">Items</span>
						</div>
						<div className={`w-8 sm:w-12 lg:w-16 h-0.5 ${currentStep > 1 ? "bg-blue-500" : "bg-gray-200"}`} />
						<div className={`flex items-center ${currentStep >= 2 ? "text-blue-500" : "text-gray-400"}`}>
							<div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-semibold text-sm sm:text-base ${currentStep > 2 ? "bg-blue-500 text-white" : currentStep === 2 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>2</div>
							<span className="ml-2 font-medium text-xs sm:text-sm lg:text-base hidden sm:inline">Locations</span>
						</div>
						<div className={`w-8 sm:w-12 lg:w-16 h-0.5 ${currentStep > 2 ? "bg-blue-500" : "bg-gray-200"}`} />
						<div className={`flex items-center ${currentStep >= 3 ? "text-blue-500" : "text-gray-400"}`}>
							<div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-semibold text-sm sm:text-base ${currentStep === 3 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>3</div>
							<span className="ml-2 font-medium text-xs sm:text-sm lg:text-base hidden sm:inline">Details</span>
						</div>
					</div>
				</div>
			</form>

			{/* Custom Item Modal */}
			{showCustomItemModal && (
				<>
					<div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={closeCustomItemModal} />
					<div className="fixed inset-0 z-50 flex text-black items-center justify-center p-4">
						<div className="bg-white border-2 border-gray-300 rounded-xl shadow-2xl shadow-gray-500/20 p-6 w-full max-w-lg mx-auto">
							<div className="flex items-center gap-3 mb-6">
								<div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
									<FiPlus className="w-5 h-5 text-blue-600" />
								</div>
								<h3 className="text-xl font-semibold text-gray-900">Please add item details</h3>
								<button type="button" className="ml-auto text-gray-400 hover:text-gray-600" onClick={closeCustomItemModal}>
									<FiX className="w-6 h-6" />
								</button>
							</div>

							<form onSubmit={handleCustomItemSubmit(handleCustomItemModalSubmit)} className="space-y-4">
								<div className="grid grid-cols-4 gap-4 items-end">
									<div className="col-span-3">
										<label className="block text-sm font-medium text-gray-700 mb-2">Item name</label>
										<Controller name="name" control={customItemControl} rules={{ required: "Item name is required" }} render={({ field }) => <input {...field} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" type="text" placeholder="Name" />} />
										{customItemErrors.name && <p className="mt-1 text-sm text-red-600">{customItemErrors.name.message}</p>}
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
										<Controller name="quantity" control={customItemControl} rules={{ required: "Quantity is required", min: 1 }} render={({ field }) => <input {...field} type="number" min="1" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => field.onChange(parseInt(e.target.value) || 1)} />} />
									</div>
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Estimated Dimensions</label>
									<div className="grid grid-cols-4 gap-2">
										<Controller name="width" control={customItemControl} render={({ field }) => <input {...field} type="number" min="0" step="0.1" className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Width" />} />
										<Controller name="height" control={customItemControl} render={({ field }) => <input {...field} type="number" min="0" step="0.1" className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Height" />} />
										<Controller name="depth" control={customItemControl} render={({ field }) => <input {...field} type="number" min="0" step="0.1" className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Depth" />} />
										<Controller
											name="dimensionUnit"
											control={customItemControl}
											render={({ field }) => (
												<select {...field} className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
													<option value="cm">cm</option>
													<option value="m">m</option>
													<option value="in">in</option>
													<option value="ft">ft</option>
												</select>
											)}
										/>
									</div>
								</div>

								<div>
									<div className="flex items-center justify-between mb-2">
										<label className="block text-sm font-medium text-gray-700">Estimated Weight</label>
									</div>
									<p className="text-sm text-gray-500 mb-3">If unsure, use your own weight to help you estimate!</p>
									<div className="grid grid-cols-2 gap-4">
										<Controller name="weight" control={customItemControl} render={({ field }) => <input {...field} type="number" min="0" step="0.1" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Estimated Weight" />} />
										<Controller
											name="weightUnit"
											control={customItemControl}
											render={({ field }) => (
												<select {...field} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
													<option value="kg">kg</option>
													<option value="g">g</option>
													<option value="lb">lb</option>
													<option value="oz">oz</option>
												</select>
											)}
										/>
									</div>
								</div>

								<div className="flex justify-end gap-4 pt-4">
									<button type="button" className="px-6 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium" style={{ borderRadius: "8px" }} onClick={closeCustomItemModal}>
										Cancel
									</button>
									<button type="submit" className="px-6 py-3 text-white font-medium transition-colors" style={{ borderRadius: "8px", backgroundColor: "#0984e3" }}>
										Submit
									</button>
								</div>
							</form>
						</div>
					</div>
				</>
			)}
		</div>
	);
};

export default CourierServiceForm;
