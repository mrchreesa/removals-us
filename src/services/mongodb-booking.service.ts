import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export interface CourierBooking {
	_id?: ObjectId;
	serviceType: "courier";
	name: string;
	email: string;
	phone: string;
	pickupLocation: string;
	pickupFloor: string;
	pickupLiftAvailable: boolean;
	deliveryLocation: string;
	deliveryFloor: string;
	deliveryLiftAvailable: boolean;
	parkingAvailable: boolean;
	parkingDistance: number;
	totalAmount: number;
	selectedItems: Array<{ category: string; item: string; quantity: number }>;
	movingDate: string;
	movingTime: string;
	additionalHelp: boolean;
	specialInstructions?: string;
	routeDistance?: number;
	pricingBreakdown: {
		itemsTotal?: number;
		floorCharges?: number;
		distanceCharge?: number;
		parkingCharge?: number;
		dateSurcharge?: number;
		additionalHelpCharge?: number;
	};
	status: "pending" | "confirmed" | "completed" | "cancelled";
	paymentStatus?: "unpaid" | "paid" | "failed" | "refunded";
	paymentIntentId?: string;
	stripeSessionId?: string;
	amountPaid?: number;
	currency?: string;
	paidAt?: Date;
	paymentFailureReason?: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface RemovalBooking {
	_id?: ObjectId;
	serviceType: "home-removals";
	name: string;
	email: string;
	phone: string;
	pickupLocation: string;
	pickupFloor: string;
	pickupLiftAvailable: boolean;
	deliveryLocation: string;
	deliveryFloor: string;
	deliveryLiftAvailable: boolean;
	parkingAvailable: boolean;
	parkingDistance: number;
	totalAmount: number;
	hours: number;
	men: number;
	date: string;
	timeSlot: string;
	exactTime?: string;
	subtotalExVat: number;
	vatAmount?: number;
	specialInstructions?: string;
	routeDistance?: number;
	pricingBreakdown: {
		baseRate?: number;
		exactTimeCharge?: number;
		bookingDateSurcharge?: number;
		floorCharges?: number;
		parkingCharge?: number;
		distanceCharge?: number;
	};
	status: "pending" | "confirmed" | "completed" | "cancelled";
	paymentStatus?: "unpaid" | "paid" | "failed" | "refunded";
	paymentIntentId?: string;
	stripeSessionId?: string;
	amountPaid?: number;
	currency?: string;
	paidAt?: Date;
	paymentFailureReason?: string;
	createdAt: Date;
	updatedAt: Date;
}

class MongoDBBookingService {
	private collectionName = "bookings";

	private serializeBooking<T extends { _id?: ObjectId | string }>(booking: T | null) {
		if (!booking) {
			return null;
		}

		const { _id, ...rest } = booking as T & { _id?: ObjectId | string };
		const id = typeof _id === "string" ? _id : _id?.toString();

		return {
			...rest,
			...(id ? { _id: id, id } : {}),
		};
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
			const db = await getDatabase();
			const collection = db.collection<CourierBooking>(this.collectionName);

			const movingTime = formData.movingTime || "flexible";

			const booking: Omit<CourierBooking, "_id"> = {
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
				selectedItems: formData.selectedItems,
				movingDate: formData.movingDate,
				movingTime: movingTime,
				additionalHelp: formData.additionalHelp ?? false,
				specialInstructions: formData.specialInstructions,
				routeDistance: formData.routeDistance,
				pricingBreakdown: {
					itemsTotal: formData.itemsSubtotal,
					floorCharges: formData.floorCharges,
					distanceCharge: formData.distanceCharge,
					parkingCharge: formData.parkingCharge,
					dateSurcharge: formData.dateSurcharge,
					additionalHelpCharge: formData.additionalHelpCharge,
				},
				status: "pending",
				createdAt: new Date(),
				updatedAt: new Date(),
			};

			console.log("📤 Creating courier booking in MongoDB:", JSON.stringify(booking, null, 2));

			const result = await collection.insertOne(booking as any);

			const insertedBooking = await collection.findOne({ _id: result.insertedId });

			console.log("✅ Courier booking created with ID:", result.insertedId);

			return {
				success: true,
				data: this.serializeBooking(insertedBooking),
			};
		} catch (error: any) {
			console.error("Error creating courier booking in MongoDB:", error);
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
			const db = await getDatabase();
			const collection = db.collection<RemovalBooking>(this.collectionName);

			const booking: Omit<RemovalBooking, "_id"> = {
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
				vatAmount: formData.vatAmount,
				specialInstructions: formData.specialInstructions,
				routeDistance: formData.routeDistance,
				pricingBreakdown: {
					baseRate: formData.baseRate,
					exactTimeCharge: formData.exactTimeCharge,
					bookingDateSurcharge: formData.bookingDateSurcharge,
					floorCharges: formData.floorCharges,
					parkingCharge: formData.parkingCharge,
					distanceCharge: formData.distanceCharge,
				},
				status: "pending",
				createdAt: new Date(),
				updatedAt: new Date(),
			};

			console.log("📤 Creating removal booking in MongoDB:", JSON.stringify(booking, null, 2));

			const result = await collection.insertOne(booking as any);

			const insertedBooking = await collection.findOne({ _id: result.insertedId });

			console.log("✅ Removal booking created with ID:", result.insertedId);

			return {
				success: true,
				data: this.serializeBooking(insertedBooking),
			};
		} catch (error: any) {
			console.error("Error creating removal booking in MongoDB:", error);
			return { success: false, error: error.message || "An error occurred while creating the booking" };
		}
	}

	/**
	 * Get a booking by ID
	 */
	async getBookingById(id: string): Promise<{ success: boolean; data?: CourierBooking | RemovalBooking; error?: string }> {
		try {
			const db = await getDatabase();
			const collection = db.collection(this.collectionName);

			const booking = await collection.findOne({ _id: new ObjectId(id) });

			if (!booking) {
				return { success: false, error: "Booking not found" };
			}

			return { success: true, data: this.serializeBooking(booking as CourierBooking | RemovalBooking) as CourierBooking | RemovalBooking };
		} catch (error: any) {
			console.error("Error fetching booking from MongoDB:", error);
			return { success: false, error: error.message || "An error occurred while fetching the booking" };
		}
	}

	/**
	 * Get all bookings with optional filters
	 */
	async getBookings(filters?: { serviceType?: "courier" | "home-removals"; status?: "pending" | "confirmed" | "completed" | "cancelled"; email?: string; startDate?: Date; endDate?: Date }): Promise<{ success: boolean; data?: Array<CourierBooking | RemovalBooking>; error?: string }> {
		try {
			const db = await getDatabase();
			const collection = db.collection(this.collectionName);

			const query: any = {};

			if (filters?.serviceType) {
				query.serviceType = filters.serviceType;
			}

			if (filters?.status) {
				query.status = filters.status;
			}

			if (filters?.email) {
				query.email = filters.email;
			}

			if (filters?.startDate || filters?.endDate) {
				query.createdAt = {};
				if (filters.startDate) {
					query.createdAt.$gte = filters.startDate;
				}
				if (filters.endDate) {
					query.createdAt.$lte = filters.endDate;
				}
			}

			const bookings = await collection.find(query).sort({ createdAt: -1 }).toArray();

			return { success: true, data: bookings.map((booking) => this.serializeBooking(booking as CourierBooking | RemovalBooking)) as Array<CourierBooking | RemovalBooking> };
		} catch (error: any) {
			console.error("Error fetching bookings from MongoDB:", error);
			return { success: false, error: error.message || "An error occurred while fetching bookings" };
		}
	}

	/**
	 * Update a booking status
	 */
	async updateBookingStatus(id: string, status: "pending" | "confirmed" | "completed" | "cancelled"): Promise<{ success: boolean; data?: any; error?: string }> {
		try {
			const db = await getDatabase();
			const collection = db.collection(this.collectionName);

			const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: { status, updatedAt: new Date() } });

			if (result.matchedCount === 0) {
				return { success: false, error: "Booking not found" };
			}

			const updatedBooking = await collection.findOne({ _id: new ObjectId(id) });

			return { success: true, data: this.serializeBooking(updatedBooking) };
		} catch (error: any) {
			console.error("Error updating booking status in MongoDB:", error);
			return { success: false, error: error.message || "An error occurred while updating the booking" };
		}
	}

	/**
	 * Update booking payment details
	 */
	async updateBookingPaymentDetails(
		id: string,
		paymentDetails: {
			paymentStatus?: "unpaid" | "paid" | "failed" | "refunded";
			paymentIntentId?: string;
			stripeSessionId?: string;
			amountPaid?: number;
			currency?: string;
			paidAt?: Date;
			paymentFailureReason?: string;
		}
	): Promise<{ success: boolean; data?: any; error?: string }> {
		try {
			const db = await getDatabase();
			const collection = db.collection(this.collectionName);

			const updateData: any = {
				...paymentDetails,
				updatedAt: new Date(),
			};

			const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: updateData });

			if (result.matchedCount === 0) {
				return { success: false, error: "Booking not found" };
			}

			const updatedBooking = await collection.findOne({ _id: new ObjectId(id) });

			return { success: true, data: this.serializeBooking(updatedBooking) };
		} catch (error: any) {
			console.error("Error updating booking payment details in MongoDB:", error);
			return { success: false, error: error.message || "An error occurred while updating payment details" };
		}
	}

	/**
	 * Delete a booking
	 */
	async deleteBooking(id: string): Promise<{ success: boolean; error?: string }> {
		try {
			const db = await getDatabase();
			const collection = db.collection(this.collectionName);

			const result = await collection.deleteOne({ _id: new ObjectId(id) });

			if (result.deletedCount === 0) {
				return { success: false, error: "Booking not found" };
			}

			return { success: true };
		} catch (error: any) {
			console.error("Error deleting booking from MongoDB:", error);
			return { success: false, error: error.message || "An error occurred while deleting the booking" };
		}
	}
}

// Export singleton instance
export const mongoDBBookingService = new MongoDBBookingService();
