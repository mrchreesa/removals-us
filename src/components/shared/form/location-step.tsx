"use client";

import React from "react";
import { FloorOptions } from "@/data/moving-items-seed";
import { useLocationContext } from "@/contexts/LocationContext";
import AddressInput from "./address-input";
import DynamicRouteMap from "../map/dynamic-route-map";
import MainBtn from "../button/main-btn";

interface LocationStepProps {
	// Values
	pickupLocation: string;
	pickupFloor: string;
	deliveryLocation: string;
	deliveryFloor: string;
	pickupLiftAvailable?: boolean;
	deliveryLiftAvailable?: boolean;

	// Change handlers
	onPickupLocationChange: (value: string) => void;
	onPickupFloorChange: (value: string) => void;
	onDeliveryLocationChange: (value: string) => void;
	onDeliveryFloorChange: (value: string) => void;
	onPickupLiftAvailableChange?: (value: boolean) => void;
	onDeliveryLiftAvailableChange?: (value: boolean) => void;

	// Navigation
	onPrevious: () => void;
	onNext: () => void;

	// Optional customization
	title?: string;
	description?: string;
	errors?: {
		pickupLocation?: string;
		deliveryLocation?: string;
		pickupFloor?: string;
		deliveryFloor?: string;
	};
	previousButtonText?: string;
	nextButtonText?: string;
	className?: string;
	/** When true, show a static demo placeholder instead of the Google Maps route preview (e.g. courier flow). */
	demoRoutePreview?: boolean;
}

const LocationStep: React.FC<LocationStepProps> = ({ pickupLocation, pickupFloor, deliveryLocation, deliveryFloor, pickupLiftAvailable = false, deliveryLiftAvailable = false, onPickupLocationChange, onPickupFloorChange, onDeliveryLocationChange, onDeliveryFloorChange, onPickupLiftAvailableChange, onDeliveryLiftAvailableChange, onPrevious, onNext, title = "Where are you moving from and to?", description = "Enter your pickup and delivery locations", errors, previousButtonText = "Previous", nextButtonText = "Next Step", className = "", demoRoutePreview = false }) => {
	const { locationState } = useLocationContext();
	return (
		<div className={`space-y-6 lg:space-y-8 ${className}`}>
			<div className="text-center lg:text-left">
				<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{title}</h2>
				<p className="text-gray-600 text-sm sm:text-base mb-4">{description}</p>
			</div>

			{/* Layout: Left address forms, Right map */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
				{/* Address Forms */}
				<div className="space-y-4 lg:space-y-6  md:col-span-2">
					{/* Pickup Details */}
					<div className="bg-white border-2 border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-gray-300/30 transition-all duration-300">
						<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Pickup Details</h4>
						<div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-gray-900">
							<div className="md:col-span-3">
								<label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
								<AddressInput value={pickupLocation} onChange={onPickupLocationChange} placeholder="e.g. 200 W Jackson Blvd, Chicago, IL 60606" error={errors?.pickupLocation} />
							</div>
							<div>
								<label className="block text-sm  font-medium text-gray-700 mb-2">Floor</label>
								<select className="w-full px-3 py-3 border-2 !bg-white border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" value={pickupFloor} onChange={(e) => onPickupFloorChange(e.target.value)}>
									{FloorOptions.map((floor, index) => (
										<option key={index} value={floor}>
											{floor}
										</option>
									))}
								</select>
								{errors?.pickupFloor && <p className="mt-1 text-sm text-red-600">{errors.pickupFloor}</p>}
							</div>
						</div>
						{pickupFloor !== "Ground floor" && pickupFloor !== "Ground" && (
							<div className="mt-4 pt-4 border-t border-gray-200">
								<label className="flex items-center gap-3 cursor-pointer group">
									<input type="checkbox" checked={pickupLiftAvailable} onChange={(e) => onPickupLiftAvailableChange?.(e.target.checked)} className="w-5 h-5 text-blue-500 border-2 border-gray-300 rounded cursor-pointer transition-all duration-200" />
									<span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">Elevator available?</span>
								</label>
							</div>
						)}
					</div>

					{/* Delivery Details */}
					<div className="bg-white border-2 border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-gray-300/30 transition-all duration-300">
						<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Delivery Details</h4>
						<div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg- text-gray-900">
							<div className="md:col-span-3">
								<label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
								<AddressInput value={deliveryLocation} onChange={onDeliveryLocationChange} placeholder="e.g. 400 N Water St, Milwaukee, WI 53202" error={errors?.deliveryLocation} />
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Floor</label>
								<select className="w-full px-3 py-3 border-2 border-gray-300 !bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200" value={deliveryFloor} onChange={(e) => onDeliveryFloorChange(e.target.value)}>
									{FloorOptions.map((floor, index) => (
										<option key={index} value={floor}>
											{floor}
										</option>
									))}
								</select>
								{errors?.deliveryFloor && <p className="mt-1 text-sm text-red-600">{errors.deliveryFloor}</p>}
							</div>
						</div>
						{deliveryFloor !== "Ground floor" && deliveryFloor !== "Ground" && (
							<div className="mt-4 pt-4 border-t border-gray-200 ">
								<label className="flex items-center gap-3 cursor-pointer group">
									<input type="checkbox" checked={deliveryLiftAvailable} onChange={(e) => onDeliveryLiftAvailableChange?.(e.target.checked)} className="w-5 h-5 text-blue-500 border-2 border-gray-300 rounded cursor-pointer transition-all duration-200" />
									<span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">Elevator available?</span>
								</label>
							</div>
						)}
					</div>
				</div>

				{/* Route Map */}
				<div className="xl:sticky xl:top-6">
					<div className="bg-white border-2 border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 lg:p-6 shadow-lg shadow-gray-200/50">
						<h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">Route Preview</h4>
						{demoRoutePreview ? (
							<div className="h-64 sm:h-80 lg:h-96 rounded-lg border-2 border-dashed border-gray-900 bg-white flex items-center justify-center p-4">
								<p className="text-center text-base sm:text-lg font-semibold text-black">Demo Route Preview Here</p>
							</div>
						) : (
							<DynamicRouteMap pickupAddress={locationState.pickupAddress} dropoffAddress={locationState.dropoffAddress} className="h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden" />
						)}
					</div>
				</div>
			</div>

			<div className="flex flex-col sm:flex-row gap-4 w-full sm:justify-between mt-6 lg:mt-8">
				<MainBtn onClick={onPrevious} text={previousButtonText} className="bg-gray-500 !w-full sm:!w-auto hover:bg-gray-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-2 sm:order-1" />
				<MainBtn onClick={onNext} text={nextButtonText} className="bg-blue-500 !w-full sm:!w-auto hover:bg-blue-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg order-1 sm:order-2" />
			</div>
		</div>
	);
};

export default LocationStep;
