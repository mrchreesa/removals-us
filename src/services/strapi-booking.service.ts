class StrapiBookingService {
	private apiUrl: string;

	constructor() {
		// Use Next.js API route for secure token handling
		this.apiUrl = "/api/bookings";
	}

	/**
	 * Create a new booking for courier service
	 */
	async createCourierBooking(formData: {
		name: string;
		email: string;
		phone: string;
		pickupLocation: string;
		pickupFloor: string;
		deliveryLocation: string;
		deliveryFloor: string;
		pickupLiftAvailable?: boolean;
		deliveryLiftAvailable?: boolean;
		selectedItems: Array<{ category: string; item: string; quantity: number }>;
		movingDate: string;
		movingTime?: string;
		specialInstructions?: string;
		parkingAvailable?: boolean;
		parkingDistance?: number;
		additionalHelp?: boolean;
		totalAmount?: number;
		itemsSubtotal?: number;
		floorCharges?: number;
		distanceCharge?: number;
		parkingCharge?: number;
		dateSurcharge?: number;
		additionalHelpCharge?: number;
		routeDistance?: number;
	}): Promise<{ success: boolean; data?: any; error?: string }> {
		try {
			// Transform selected items to match Strapi's line-item component
			const items = formData.selectedItems.map((item) => ({
				category: item.category,
				item: item.item,
				quantity: item.quantity,
			}));

			// Map time slot
			const movingTime = formData.movingTime || "flexible";

			const bookingData: any = {
				serviceType: "courier",
				name: formData.name,
				email: formData.email,
				phone: formData.phone,
				pickupLocation: formData.pickupLocation,
				pickupFloor: formData.pickupFloor || "Ground",
				pickupLiftAvailable: formData.pickupLiftAvailable ?? false,
				deliveryLocation: formData.deliveryLocation,
				deliveryFloor: formData.deliveryFloor || "Ground",
				deliveryLiftAvailable: formData.deliveryLiftAvailable ?? false,
				parkingAvailable: formData.parkingAvailable ?? true,
				parkingDistance: formData.parkingDistance ?? 0,
				totalAmount: formData.totalAmount ?? 0,
				selectedItems: items,
				movingDate: formData.movingDate,
				movingTime: movingTime,
				additionalHelp: formData.additionalHelp ?? false,
				pricingBreakdown: {
					itemsTotal: formData.itemsSubtotal,
					floorCharges: formData.floorCharges,
					distanceCharge: formData.distanceCharge,
					parkingCharge: formData.parkingCharge,
					dateSurcharge: formData.dateSurcharge,
					additionalHelpCharge: formData.additionalHelpCharge,
				},
			};

			// Add optional fields only if they have values
			if (formData.specialInstructions) {
				bookingData.specialInstructions = formData.specialInstructions;
			}
			if (formData.routeDistance !== undefined && formData.routeDistance !== null) {
				bookingData.routeDistance = formData.routeDistance;
			}

			console.log("📤 Sending courier booking:", JSON.stringify(bookingData, null, 2));

			const response = await fetch(this.apiUrl, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(bookingData),
			});

			if (!response.ok) {
				const errorData = await response.json();
				console.error("Courier booking API error:", JSON.stringify(errorData, null, 2));
				throw new Error(errorData.error?.message || errorData.message || "Failed to create booking");
			}

			const result = await response.json();
			return { success: true, data: result.data };
		} catch (error: any) {
			console.error("Error creating courier booking:", error);
			return { success: false, error: error.message || "An error occurred while creating the booking" };
		}
	}

	/**
	 * Create a new booking for home removal service
	 */
	async createRemovalBooking(formData: {
		name: string;
		email: string;
		phone: string;
		pickupLocation: string;
		pickupFloor: string;
		pickupLiftAvailable?: boolean;
		deliveryLocation: string;
		deliveryFloor: string;
		deliveryLiftAvailable?: boolean;
		hours: number;
		men: number;
		date: string;
		timeSlot?: string;
		exactTime?: string;
		parkingDistance?: number;
		parkingAvailable?: boolean;
		specialInstructions?: string;
		subtotalExVat: number;
		baseRate?: number;
		exactTimeCharge?: number;
		bookingDateSurcharge?: number;
		floorCharges?: number;
		parkingCharge?: number;
		distanceCharge?: number;
		vatAmount?: number;
		totalAmount?: number;
		routeDistance?: number;
	}): Promise<{ success: boolean; data?: any; error?: string }> {
		try {
			const bookingData: any = {
				serviceType: "home-removals",
				name: formData.name,
				email: formData.email,
				phone: formData.phone,
				pickupLocation: formData.pickupLocation,
				pickupFloor: formData.pickupFloor || "Ground",
				pickupLiftAvailable: formData.pickupLiftAvailable ?? false,
				deliveryLocation: formData.deliveryLocation,
				deliveryFloor: formData.deliveryFloor || "Ground",
				deliveryLiftAvailable: formData.deliveryLiftAvailable ?? false,
				parkingAvailable: formData.parkingAvailable ?? true,
				parkingDistance: formData.parkingDistance ?? 0,
				totalAmount: formData.totalAmount ?? formData.subtotalExVat,
				hours: formData.hours,
				men: formData.men,
				date: formData.date,
				timeSlot: formData.timeSlot || "morning",
				exactTime: formData.exactTime,
				subtotalExVat: formData.subtotalExVat,
				pricingBreakdown: {
					baseRate: formData.baseRate,
					exactTimeCharge: formData.exactTimeCharge,
					bookingDateSurcharge: formData.bookingDateSurcharge,
					floorCharges: formData.floorCharges,
					parkingCharge: formData.parkingCharge,
					distanceCharge: formData.distanceCharge,
				},
			};

			// Add optional fields only if they have values
			if (formData.specialInstructions) {
				bookingData.specialInstructions = formData.specialInstructions;
			}
			if (formData.routeDistance !== undefined && formData.routeDistance !== null) {
				bookingData.routeDistance = formData.routeDistance;
			}
			if (formData.vatAmount !== undefined && formData.vatAmount !== null) {
				bookingData.vatAmount = formData.vatAmount;
			}

			const response = await fetch(this.apiUrl, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(bookingData),
			});

			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.error?.message || "Failed to create booking");
			}

			const result = await response.json();
			return { success: true, data: result.data };
		} catch (error: any) {
			console.error("Error creating removal booking:", error);
			return { success: false, error: error.message || "An error occurred while creating the booking" };
		}
	}
}

// Export singleton instance
export const strapiBookingService = new StrapiBookingService();
