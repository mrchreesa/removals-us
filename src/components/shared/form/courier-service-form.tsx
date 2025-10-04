"use client";

import React, { useState, useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { MovingCategoriesData, FloorOptions } from "@/data/moving-items-seed";
import MainBtn from "../button/main-btn";
import { FiSearch, FiPlus, FiMinus, FiX } from "react-icons/fi";
import { useLocationContext } from "@/contexts/LocationContext";
import AddressInput from "./address-input";
import DynamicRouteMap from "../map/dynamic-route-map";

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
	movingDate: string;
	movingTime: string;
	specialInstructions: string;
	name: string;
	email: string;
	phone: string;
};

const CourierServiceForm: React.FC = () => {
	const { locationState, setPickupAddress, setDropoffAddress, setPickupFloor, setDropoffFloor } = useLocationContext();

	const [currentStep, setCurrentStep] = useState(1);
	const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
	const [activeCategory, setActiveCategory] = useState<string>(MovingCategoriesData[0]?.name || "");
	const [customItem, setCustomItem] = useState("");
	const [searchResults, setSearchResults] = useState<{ category: string; item: string }[]>([]);
	const [showSearchResults, setShowSearchResults] = useState(false);
	const [showCustomItemModal, setShowCustomItemModal] = useState(false);
	const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

	const {
		handleSubmit,
		control,
		formState: { errors },
		setValue,
	} = useForm<FormData>({
		defaultValues: {
			selectedItems: [],
			customItem: "",
			pickupLocation: locationState.pickupAddress,
			pickupFloor: locationState.pickupFloor || "Ground floor",
			deliveryLocation: locationState.dropoffAddress,
			deliveryFloor: locationState.dropoffFloor || "Ground floor",
			movingDate: "",
			movingTime: "",
			specialInstructions: "",
			name: "",
			email: "",
			phone: "",
		},
	});

	// Update form values when global state changes
	useEffect(() => {
		setValue("pickupLocation", locationState.pickupAddress);
		setValue("deliveryLocation", locationState.dropoffAddress);
		setValue("pickupFloor", locationState.pickupFloor || "Ground floor");
		setValue("deliveryFloor", locationState.dropoffFloor || "Ground floor");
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
		setShowSearchResults(results.length > 0);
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

	const onSubmit = (data: FormData) => {
		data.selectedItems = selectedItems;
		console.log("Courier Service Form Data:", data);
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
		<div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
			<form onSubmit={handleSubmit(onSubmit)} noValidate>
				{/* Step 1: What are you moving? */}
				{currentStep === 1 && (
					<div className="space-y-6 lg:space-y-8">
						<div className="text-center lg:text-left">
							<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Which item do you need to deliver?</h2>
							<p className="text-gray-600 text-sm sm:text-base">Select items from categories or search for specific items</p>
						</div>

						{/* Layout: Left categories, Center content, Right selected items */}
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
							{/* Categories */}
							<aside className="lg:col-span-3">
								<div className="bg-white border-2 border-gray-200 rounded-2xl p-4 lg:p-6">
									<h3 className="text-lg font-semibold text-gray-900 mb-4 text-center lg:text-left">Categories</h3>
									<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-1 gap-3 lg:gap-4">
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
								<div className="mb-4 lg:mb-6 relative">
									<FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#0984e3" }} />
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
																<div className="quantity-controls">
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
																<button type="button" className="px-3 py-1 text-sm rounded-full text-white font-semibold" style={{ backgroundColor: "#0984e3" }} onMouseDown={() => addItemFromSearch(result.category, result.item)}>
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
												<button
													type="button"
													className="font-medium"
													style={{ color: "#0984e3" }}
													onClick={() => {
														addCustomItem();
														setShowSearchResults(false);
													}}
												>
													Add as custom item instead
												</button>
											</div>
										</div>
									)}
								</div>

								<p className="text-gray-600 mb-3 lg:mb-4 text-sm lg:text-base">Or quickly add from list of popular items below:</p>

								{/* Items for active category */}
								<div className="space-y-2 lg:space-y-3">
									{activeCategoryObj?.items?.map((item, idx) => {
										const selectedItem = selectedItems.find((selected) => selected.category === activeCategory && selected.item === item);

										return (
											<div key={idx} className="flex items-center justify-between bg-white border-2 border-gray-200 rounded-xl px-3 lg:px-4 py-3 lg:py-4 hover:shadow-md transition-all">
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
													<button type="button" className="qty-btn !px-5 !py-2" onClick={() => addItem(activeCategory, item)}>
														Add
													</button>
												)}
											</div>
										);
									})}
								</div>

								{/* Continue */}
								<div className="flex justify-center mt-6 lg:mt-8">
									<MainBtn onClick={nextStep} text="Continue" className={`primary w-full sm:w-auto px-8 lg:px-12 py-3 lg:py-4 text-base lg:text-lg ${selectedItems.length === 0 ? "opacity-60 pointer-events-none" : ""}`} disabled={selectedItems.length === 0} />
								</div>
							</section>

							{/* Selected Items Sidebar */}
							<aside className="lg:col-span-3 order-last">
								<div className="selected-items-sidebar lg:sticky lg:top-6">
									<div className="sidebar-header">
										<div className="sidebar-title">
											<h5>Selected Items</h5>
											<span className="items-count">{selectedItems.length}</span>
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
												{selectedItems.map((selectedItem, index) => (
													<div key={index} className="selected-item">
														<div className="item-details">
															<h6 className="item-name">{selectedItem.item}</h6>
															<span className="item-category">{selectedItem.category}</span>
														</div>
														<div className="item-controls">
															<div className="quantity-controls">
																<button type="button" className="qty-btn" onClick={() => updateQuantity(index, selectedItem.quantity - 1)}>
																	<FiMinus />
																</button>
																<span className="quantity">{selectedItem.quantity}</span>
																<button type="button" className="qty-btn" onClick={() => updateQuantity(index, selectedItem.quantity + 1)}>
																	<FiPlus />
																</button>
															</div>
															<button type="button" className="edit-btn" onClick={() => removeItem(index)} title="Remove item">
																<FiX />
															</button>
														</div>
													</div>
												))}
											</div>
										</>
									)}
								</div>
							</aside>
						</div>
					</div>
				)}

				{/* Step 2: Where are you moving from and to? */}
				{currentStep === 2 && (
					<div className="space-y-6 lg:space-y-8">
						<div className="text-center lg:text-left">
							<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Where are you moving from and to?</h2>
							<p className="text-gray-600 text-sm sm:text-base mb-4">Enter your pickup and delivery locations</p>
							{locationState.pickupAddress && locationState.dropoffAddress && <div className="inline-flex bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">✓ Addresses pre-filled from your quote</div>}
						</div>

						{/* Layout: Left address forms, Right map */}
						<div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
							{/* Address Forms */}
							<div className="space-y-4 lg:space-y-6">
								{/* Pickup Details */}
								<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-gray-300/30 transition-all duration-300">
									<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Pickup Details</h4>
									<div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
										<div className="md:col-span-3">
											<label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
											<Controller
												name="pickupLocation"
												control={control}
												rules={{ required: "Pickup location is required" }}
												render={({ field }) => (
													<AddressInput
														value={field.value}
														onChange={(value) => {
															field.onChange(value);
															setPickupAddress(value);
														}}
														placeholder="Birnam Rd, Finsbury Park, London"
														error={errors.pickupLocation?.message}
													/>
												)}
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Floor</label>
											<Controller
												name="pickupFloor"
												control={control}
												rules={{ required: "Floor selection is required" }}
												render={({ field }) => (
													<select
														className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200"
														{...field}
														onChange={(e) => {
															field.onChange(e);
															setPickupFloor(e.target.value);
														}}
													>
														{FloorOptions.map((floor, index) => (
															<option key={index} value={floor}>
																{floor}
															</option>
														))}
													</select>
												)}
											/>
										</div>
									</div>
								</div>

								{/* Delivery Details */}
								<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-gray-300/30 transition-all duration-300">
									<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Delivery Details</h4>
									<div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
										<div className="md:col-span-3">
											<label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
											<Controller
												name="deliveryLocation"
												control={control}
												rules={{ required: "Delivery location is required" }}
												render={({ field }) => (
													<AddressInput
														value={field.value}
														onChange={(value) => {
															field.onChange(value);
															setDropoffAddress(value);
														}}
														placeholder="Collings Cl, London N22 8RL, UK"
														error={errors.deliveryLocation?.message}
													/>
												)}
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">Floor</label>
											<Controller
												name="deliveryFloor"
												control={control}
												rules={{ required: "Floor selection is required" }}
												render={({ field }) => (
													<select
														className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200"
														{...field}
														onChange={(e) => {
															field.onChange(e);
															setDropoffFloor(e.target.value);
														}}
													>
														{FloorOptions.map((floor, index) => (
															<option key={index} value={floor}>
																{floor}
															</option>
														))}
													</select>
												)}
											/>
										</div>
									</div>
								</div>
							</div>

							{/* Route Map */}
							<div className="xl:sticky xl:top-6">
								<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50">
									<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Route Preview</h4>
									<div className="flex items-center justify-center gap-2 mb-4 bg-gray-50 p-3 rounded-lg">
										<div className="w-3 h-3 bg-green-500 rounded-full"></div>
										<span className="text-sm font-medium text-gray-700">Pickup</span>
										<div className="w-8 border-t border-blue-300"></div>
										<div className="w-3 h-3 bg-red-500 rounded-full"></div>
										<span className="text-sm font-medium text-gray-700">Dropoff</span>
									</div>
									<DynamicRouteMap pickupAddress={locationState.pickupAddress} dropoffAddress={locationState.dropoffAddress} className="h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden" />
								</div>
							</div>
						</div>

						<div className="flex flex-col sm:flex-row gap-4 sm:justify-between mt-6 lg:mt-8">
							<MainBtn onClick={prevStep} text="Previous" className="bg-gray-500 hover:bg-gray-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-2 sm:order-1" />
							<MainBtn onClick={nextStep} text="Next Step" className="bg-blue-500 hover:bg-blue-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-1 sm:order-2" />
						</div>
					</div>
				)}

				{/* Step 3: Contact & Additional Details */}
				{currentStep === 3 && (
					<div className="space-y-6 lg:space-y-8">
						<div className="text-center lg:text-left">
							<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Contact & Moving Details</h2>
							<p className="text-gray-600 text-sm sm:text-base">Provide your contact information and preferences</p>
						</div>

						<div className="bg-white border-2 border-gray-200 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-gray-300/30 transition-all duration-300">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
									<Controller name="name" control={control} rules={{ required: "Name is required" }} render={({ field }) => <input {...field} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="text" placeholder="Your full name" />} />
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
										render={({ field }) => <input {...field} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="email" placeholder="your.email@example.com" />}
									/>
									{errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
									<Controller name="phone" control={control} rules={{ required: "Phone number is required" }} render={({ field }) => <input {...field} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="tel" placeholder="+44 7XXX XXXXXX" />} />
									{errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Preferred Moving Date</label>
									<Controller name="movingDate" control={control} rules={{ required: "Moving date is required" }} render={({ field }) => <input {...field} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" type="date" />} />
									{errors.movingDate && <p className="mt-1 text-sm text-red-600">{errors.movingDate.message}</p>}
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
									<Controller
										name="movingTime"
										control={control}
										render={({ field }) => (
											<select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" {...field}>
												<option value="">Select time</option>
												<option value="morning">Morning (8AM - 12PM)</option>
												<option value="afternoon">Afternoon (12PM - 5PM)</option>
												<option value="evening">Evening (5PM - 8PM)</option>
												<option value="flexible">Flexible</option>
											</select>
										)}
									/>
								</div>

								<div className="md:col-span-2">
									<label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
									<Controller name="specialInstructions" control={control} render={({ field }) => <textarea {...field} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200 resize-none" rows={4} placeholder="Any special instructions for pickup or delivery..." />} />
								</div>
							</div>
						</div>

						<div className="flex flex-col sm:flex-row gap-4 sm:justify-between mt-6 lg:mt-8">
							<MainBtn onClick={prevStep} text="Previous" className="bg-gray-500 hover:bg-gray-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-2 sm:order-1" />
							<MainBtn type="submit" text="Get Quote" className="bg-blue-500 hover:bg-blue-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-1 sm:order-2" />
						</div>
					</div>
				)}

				{/* Progress Indicator */}
				<div className="mt-8">
					<div className="flex items-center justify-center space-x-8">
						<div className={`flex items-center ${currentStep >= 1 ? "text-blue-500" : "text-gray-400"}`}>
							<div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep > 1 ? "bg-blue-500 text-white" : currentStep === 1 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>1</div>
							<span className="ml-2 font-medium">Items</span>
						</div>
						<div className={`w-16 h-0.5 ${currentStep > 1 ? "bg-blue-500" : "bg-gray-200"}`} />
						<div className={`flex items-center ${currentStep >= 2 ? "text-blue-500" : "text-gray-400"}`}>
							<div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep > 2 ? "bg-blue-500 text-white" : currentStep === 2 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>2</div>
							<span className="ml-2 font-medium">Locations</span>
						</div>
						<div className={`w-16 h-0.5 ${currentStep > 2 ? "bg-blue-500" : "bg-gray-200"}`} />
						<div className={`flex items-center ${currentStep >= 3 ? "text-blue-500" : "text-gray-400"}`}>
							<div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep === 3 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"}`}>3</div>
							<span className="ml-2 font-medium">Details</span>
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
