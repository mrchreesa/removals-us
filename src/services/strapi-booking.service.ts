interface AddressComponent {
	street: string;
	postcode?: string;
	city?: string;
	floor?: number;
	hasLift?: boolean;
	special_instructions?: string;
}

interface LineItem {
	item_name: string;
	quantity: number;
}

interface CourierServiceDetails {
	__component: "service.courier-per-item";
	item: LineItem[];
}

interface RemovalServiceDetails {
	__component: "service.removal-per-hour";
	hours: number;
}

export interface CourierBookingData {
	customer_name: string;
	customer_email: string;
	customer_phone: number;
	pickup_address: AddressComponent;
	dropoff_address: AddressComponent;
	service_details: CourierServiceDetails[];
	datetime: string;
	booking_status: "Pending" | "Confirmed" | "In Progress" | "Completed" | "Cancelled";
	total_price?: number;
	additional_help?: boolean;
	parking_available?: boolean;
	parking_distance?: number;
}

export interface RemovalBookingData {
	customer_name: string;
	customer_email: string;
	customer_phone: number;
	pickup_address: AddressComponent;
	dropoff_address: AddressComponent;
	service_details: RemovalServiceDetails[];
	datetime: string;
	booking_status: "Pending" | "Confirmed" | "In Progress" | "Completed" | "Cancelled";
	total_price?: number;
}

class StrapiBookingService {
	private apiUrl: string;

	constructor() {
		// Use Next.js API route for secure token handling
		this.apiUrl = "/api/bookings";
	}

	/**
	 * Helper to convert phone string to number (removes non-digit characters)
	 */
	private parsePhoneNumber(phoneString: string): number {
		// Remove all non-digit characters
		const digitsOnly = phoneString.replace(/\D/g, "");
		return parseInt(digitsOnly, 10) || 0;
	}

	/**
	 * Helper to parse address string into components
	 * You may need to adjust this based on your address format
	 */
	private parseAddress(addressString: string, floor?: string, specialInstructions?: string, hasLift?: boolean): AddressComponent {
		// Basic parsing - you might want to enhance this
		const parts = addressString.split(",").map((p) => p.trim());

		return {
			street: parts[0] || addressString,
			city: parts.length > 1 ? parts[parts.length - 1] : undefined,
			postcode: parts.length > 2 ? parts[parts.length - 2] : undefined,
			floor: floor ? this.parseFloorToNumber(floor) : undefined,
			hasLift: hasLift,
			special_instructions: specialInstructions,
		};
	}

	/**
	 * Convert floor string to number
	 */
	private parseFloorToNumber(floorString: string): number {
		if (!floorString) return 0;
		if (floorString.toLowerCase().includes("ground")) return 0;
		if (floorString.toLowerCase().includes("basement")) return -1;

		// Extract number from strings like "1st floor", "2nd floor", etc.
		const match = floorString.match(/\d+/);
		return match ? parseInt(match[0]) : 0;
	}

	/**
	 * Create a new booking for courier service
	 */
	async createCourierBooking(formData: { name: string; email: string; phone: string; pickupLocation: string; pickupFloor: string; deliveryLocation: string; deliveryFloor: string; pickupLiftAvailable?: boolean; deliveryLiftAvailable?: boolean; selectedItems: Array<{ category: string; item: string; quantity: number }>; movingDate: string; movingTime?: string; specialInstructions?: string; parkingAvailable?: boolean; parkingDistance?: number; additionalHelp?: boolean }): Promise<{ success: boolean; data?: any; error?: string }> {
		try {
			// Transform selected items to line items
			const lineItems: LineItem[] = formData.selectedItems.map((item) => ({
				item_name: `${item.category} - ${item.item}`,
				quantity: item.quantity,
			}));

			// Construct datetime from date and optional time
			const datetime = this.constructDatetime(formData.movingDate, formData.movingTime);

			const bookingData: CourierBookingData = {
				customer_name: formData.name,
				customer_email: formData.email,
				customer_phone: this.parsePhoneNumber(formData.phone),
				pickup_address: this.parseAddress(formData.pickupLocation, formData.pickupFloor, formData.specialInstructions, formData.pickupLiftAvailable),
				dropoff_address: this.parseAddress(formData.deliveryLocation, formData.deliveryFloor, undefined, formData.deliveryLiftAvailable),
				service_details: [
					{
						__component: "service.courier-per-item",
						item: lineItems,
					},
				],
				datetime,
				booking_status: "Pending",
				additional_help: formData.additionalHelp,
				parking_available: formData.parkingAvailable,
				parking_distance: formData.parkingDistance,
			};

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
			console.error("Error creating courier booking:", error);
			return { success: false, error: error.message || "An error occurred while creating the booking" };
		}
	}

	/**
	 * Create a new booking for home removal service
	 */
	async createRemovalBooking(formData: { name: string; email: string; phone: string; pickupLocation: string; pickupFloor: string; pickupLiftAvailable?: boolean; deliveryLocation: string; deliveryFloor: string; deliveryLiftAvailable?: boolean; hours: number; men: number; date: string; timeSlot?: string; exactTime?: string; parkingDistance?: number; parkingAvailable?: boolean; specialInstructions?: string; subtotalExVat: number }): Promise<{ success: boolean; data?: any; error?: string }> {
		try {
			// Construct datetime from date and time slot
			const datetime = this.constructRemovalDatetime(formData.date, formData.timeSlot, formData.exactTime);

			const bookingData: RemovalBookingData = {
				customer_name: formData.name,
				customer_email: formData.email,
				customer_phone: this.parsePhoneNumber(formData.phone),
				pickup_address: this.parseAddress(formData.pickupLocation, formData.pickupFloor, formData.specialInstructions, formData.pickupLiftAvailable),
				dropoff_address: this.parseAddress(formData.deliveryLocation, formData.deliveryFloor, undefined, formData.deliveryLiftAvailable),
				service_details: [
					{
						__component: "service.removal-per-hour",
						hours: formData.hours,
					},
				],
				datetime,
				booking_status: "Pending",
				total_price: formData.subtotalExVat,
			};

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

	/**
	 * Construct datetime string from date and time
	 */
	private constructDatetime(date: string, time?: string): string {
		if (!time) {
			return new Date(date).toISOString();
		}

		// Map time slots to hours
		const timeMap: { [key: string]: string } = {
			morning: "09:00:00",
			afternoon: "13:00:00",
			evening: "17:00:00",
			flexible: "09:00:00",
		};

		const timeString = timeMap[time] || "09:00:00";
		return new Date(`${date}T${timeString}`).toISOString();
	}

	/**
	 * Construct datetime string from date and time slot for removal service
	 */
	private constructRemovalDatetime(date: string, timeSlot?: string, exactTime?: string): string {
		if (!timeSlot) {
			return new Date(date).toISOString();
		}

		// If exact time is selected, use that
		if (timeSlot === "exact" && exactTime) {
			return new Date(`${date}T${exactTime}:00`).toISOString();
		}

		// Map time slots to start time
		const timeSlotMap: { [key: string]: string } = {
			morning: "08:00:00",
			afternoon: "12:00:00",
		};

		const timeString = timeSlotMap[timeSlot] || "08:00:00";
		return new Date(`${date}T${timeString}`).toISOString();
	}
}

// Export singleton instance
export const strapiBookingService = new StrapiBookingService();
