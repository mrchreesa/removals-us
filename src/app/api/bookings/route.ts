import { NextRequest, NextResponse } from "next/server";
import { mongoDBBookingService } from "@/services/mongodb-booking.service";

export async function POST(request: NextRequest) {
	try {
		const bookingData = await request.json();

		if (!process.env.MONGODB_URL) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		let result;
		if (bookingData.serviceType === "courier") {
			result = await mongoDBBookingService.createCourierBooking(bookingData);
		} else if (bookingData.serviceType === "home-removals") {
			result = await mongoDBBookingService.createRemovalBooking(bookingData);
		} else {
			return NextResponse.json({ success: false, error: "Invalid service type. Must be 'courier' or 'home-removals'" }, { status: 400 });
		}

		if (!result.success) {
			return NextResponse.json({ success: false, error: result.error }, { status: 500 });
		}

		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		console.error("❌ Error creating booking:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while creating the booking" }, { status: 500 });
	}
}
