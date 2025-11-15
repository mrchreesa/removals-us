import { NextRequest, NextResponse } from "next/server";
import { mongoDBBookingService } from "@/services/mongodb-booking.service";

export async function POST(request: NextRequest) {
	try {
		const bookingData = await request.json();

		// console.log("📥 Received booking request for MongoDB:", JSON.stringify(bookingData, null, 2));

		// Validate required environment variables
		const mongoUrl = process.env.MONGODB_URL;

		// console.log("🔧 Environment check:");
		// console.log("  - MONGODB_URL:", mongoUrl ? "✓ Configured" : "❌ MISSING");

		if (!mongoUrl) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		// Determine service type and create booking
		let result;
		if (bookingData.serviceType === "courier") {
			result = await mongoDBBookingService.createCourierBooking(bookingData);
		} else if (bookingData.serviceType === "home-removals") {
			result = await mongoDBBookingService.createRemovalBooking(bookingData);
		} else {
			return NextResponse.json({ success: false, error: "Invalid service type. Must be 'courier' or 'home-removals'" }, { status: 400 });
		}

		if (!result.success) {
			console.error("❌ Failed to create booking:", result.error);
			return NextResponse.json({ success: false, error: result.error }, { status: 500 });
		}

		// console.log("✅ Booking created successfully in MongoDB:", result.data?.id);
		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		console.error("❌ Error creating booking in MongoDB:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while creating the booking" }, { status: 500 });
	}
}

export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const id = searchParams.get("id");

		// Validate MongoDB URL
		const mongoUrl = process.env.MONGODB_URL;
		if (!mongoUrl) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		// If ID is provided, get single booking
		if (id) {
			const result = await mongoDBBookingService.getBookingById(id);
			if (!result.success) {
				return NextResponse.json({ success: false, error: result.error }, { status: 404 });
			}
			return NextResponse.json({ success: true, data: result.data });
		}

		// Otherwise, get all bookings with optional filters
		const serviceType = searchParams.get("serviceType") as "courier" | "home-removals" | null;
		const status = searchParams.get("status") as "pending" | "confirmed" | "completed" | "cancelled" | null;
		const email = searchParams.get("email");
		const startDate = searchParams.get("startDate") ? new Date(searchParams.get("startDate")!) : undefined;
		const endDate = searchParams.get("endDate") ? new Date(searchParams.get("endDate")!) : undefined;

		const filters: any = {};
		if (serviceType) filters.serviceType = serviceType;
		if (status) filters.status = status;
		if (email) filters.email = email;
		if (startDate) filters.startDate = startDate;
		if (endDate) filters.endDate = endDate;

		const result = await mongoDBBookingService.getBookings(filters);

		if (!result.success) {
			return NextResponse.json({ success: false, error: result.error }, { status: 500 });
		}

		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		console.error("❌ Error fetching bookings from MongoDB:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while fetching bookings" }, { status: 500 });
	}
}

export async function PATCH(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const id = searchParams.get("id");

		if (!id) {
			return NextResponse.json({ success: false, error: "Booking ID is required" }, { status: 400 });
		}

		const { status } = await request.json();

		if (!status || !["pending", "confirmed", "completed", "cancelled"].includes(status)) {
			return NextResponse.json({ success: false, error: "Valid status is required" }, { status: 400 });
		}

		// Validate MongoDB URL
		const mongoUrl = process.env.MONGODB_URL;
		if (!mongoUrl) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		const result = await mongoDBBookingService.updateBookingStatus(id, status);

		if (!result.success) {
			return NextResponse.json({ success: false, error: result.error }, { status: 404 });
		}

		// console.log("✅ Booking status updated:", id, "->", status);
		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		console.error("❌ Error updating booking in MongoDB:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while updating the booking" }, { status: 500 });
	}
}

export async function DELETE(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const id = searchParams.get("id");

		if (!id) {
			return NextResponse.json({ success: false, error: "Booking ID is required" }, { status: 400 });
		}

		// Validate MongoDB URL
		const mongoUrl = process.env.MONGODB_URL;
		if (!mongoUrl) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		const result = await mongoDBBookingService.deleteBooking(id);

		if (!result.success) {
			return NextResponse.json({ success: false, error: result.error }, { status: 404 });
		}

		console.log("✅ Booking deleted:", id);
		return NextResponse.json({ success: true });
	} catch (error: any) {
		console.error("❌ Error deleting booking from MongoDB:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while deleting the booking" }, { status: 500 });
	}
}
