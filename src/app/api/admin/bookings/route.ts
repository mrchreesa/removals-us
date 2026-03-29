import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/session";
import { mongoDBBookingService } from "@/services/mongodb-booking.service";

export async function GET(request: NextRequest) {
	try {
		await requireAuth();

		if (!process.env.MONGODB_URL) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		const { searchParams } = new URL(request.url);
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
		if (error.message === "Unauthorized") {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}

		console.error("❌ Error fetching admin bookings:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while fetching bookings" }, { status: 500 });
	}
}
