"use client";

import React, { useState, useRef, useEffect } from "react";

interface AddressSuggestion {
	address: string;
	url: string;
	id: string;
}

interface FullAddress {
	postcode: string;
	latitude: number;
	longitude: number;
	formatted_address: string[];
	thoroughfare: string;
	building_name: string;
	sub_building_name: string;
	sub_building_number: string;
	building_number: string;
	line_1: string;
	line_2: string;
	line_3: string;
	line_4: string;
	locality: string;
	town_or_city: string;
	county: string;
	district: string;
	country: string;
	residential: boolean;
}

interface AddressInputProps {
	value: string;
	onChange: (value: string) => void;
	placeholder: string;
	className?: string;
	error?: string;
	isLandingPage?: boolean; // To distinguish styling between landing page and form
}

// No client-side API key; use server-side proxy routes instead

const AddressInput: React.FC<AddressInputProps> = ({ value, onChange, placeholder, className = "", error, isLandingPage = false }) => {
	const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
	const [showSuggestions, setShowSuggestions] = useState(false);
	const [loading, setLoading] = useState(false);
	const inputRef = useRef<HTMLDivElement>(null);
	const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

	// Close suggestions when clicking outside
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
				setShowSuggestions(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	// Cleanup debounce timer on unmount
	useEffect(() => {
		return () => {
			if (debounceTimerRef.current) {
				clearTimeout(debounceTimerRef.current);
			}
		};
	}, []);

	const searchAddresses = async (query: string) => {
		if (query.length < 3) {
			setSuggestions([]);
			setShowSuggestions(false);
			return;
		}

		setLoading(true);
		try {
			const response = await fetch(`/api/getaddress/autocomplete?query=${encodeURIComponent(query)}`);

			if (response.ok) {
				const data = await response.json();
				if (data.suggestions && data.suggestions.length > 0) {
					setSuggestions(data.suggestions);
					setShowSuggestions(true);
				} else {
					setSuggestions([]);
					setShowSuggestions(false);
				}
			} else if (response.status === 429) {
				console.error("Too many requests. Please wait a moment.");
			} else {
				console.error("Error searching addresses");
			}
		} catch (error) {
			console.error("Network error:", error);
		} finally {
			setLoading(false);
		}
	};

	const getFullAddress = async (id: string) => {
		setLoading(true);
		try {
			const response = await fetch(`/api/getaddress/get?id=${encodeURIComponent(id)}`);

			if (response.ok) {
				const fullAddress: FullAddress = await response.json();
				const formattedAddress = [fullAddress.line_1, fullAddress.line_2, fullAddress.line_3, fullAddress.line_4, fullAddress.town_or_city, fullAddress.county, fullAddress.postcode].filter((line) => line && line.trim() !== "").join(", ");

				onChange(formattedAddress);
				setShowSuggestions(false);
			} else {
				console.error("Error getting full address");
			}
		} catch (error) {
			console.error("Network error:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleAddressSelect = (suggestion: AddressSuggestion) => {
		// First, set the display address from the suggestion
		onChange(suggestion.address);
		// Then get the full detailed address
		getFullAddress(suggestion.id);
	};

	const handleInputChange = (inputValue: string) => {
		// Update the displayed value immediately for responsive UI
		onChange(inputValue);

		// Clear any existing debounce timer
		if (debounceTimerRef.current) {
			clearTimeout(debounceTimerRef.current);
		}

		// CRITICAL FIX: Debounce the API call to prevent excessive requests
		// Wait 500ms after user stops typing before making the API call
		// This prevents an API call on every single keystroke
		debounceTimerRef.current = setTimeout(() => {
			searchAddresses(inputValue);
		}, 1000);
	};

	const baseInputClasses = isLandingPage ? `w-full px-6 py-4  text-gray-900 text-lg rounded-full border-2 focus:outline-none focus:ring-2 transition-all ${error ? "border-red-300 focus:border-red-500 focus:ring-red-200" : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"}` : `w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200/30 transition-all duration-200 ${error ? "border-red-300 focus:border-red-500" : ""}`;

	return (
		<div className={`relative ${className}`} ref={inputRef}>
			<div className="relative ">
				<input
					type="text"
					value={value}
					onChange={(e) => handleInputChange(e.target.value)}
					onFocus={() => {
						if (suggestions.length > 0) {
							setShowSuggestions(true);
						}
					}}
					placeholder={placeholder}
					className={`${baseInputClasses} !bg-white`}
				/>
				{loading && (
					<div className="absolute right-4 top-1/2 transform -translate-y-1/2">
						<div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
					</div>
				)}
			</div>

			{error && <p className={`text-red-500 text-sm mt-1 ${isLandingPage ? "ml-2" : ""}`}>{error}</p>}

			{showSuggestions && suggestions.length > 0 && (
				<div className={`absolute z-[9999] w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto ${isLandingPage ? "border-gray-300" : "border-2 border-gray-200"}`}>
					{suggestions.map((suggestion, index) => (
						<div key={index} onClick={() => handleAddressSelect(suggestion)} className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b last:border-b-0 transition-colors">
							<div className="font-medium text-gray-900 flex items-center">
								<svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
								</svg>
								{suggestion.address}
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default AddressInput;
