import { NextRequest, NextResponse } from "next/server";
import { requireAuth, requireSuperAdmin } from "@/lib/session";
import { mongoDBBookingService } from "@/services/mongodb-booking.service";

interface RouteContext {
	params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
	try {
		await requireAuth();

		if (!process.env.MONGODB_URL) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		const { id } = await context.params;
		const result = await mongoDBBookingService.getBookingById(id);

		if (!result.success) {
			return NextResponse.json({ success: false, error: result.error }, { status: 404 });
		}

		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		if (error.message === "Unauthorized") {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}

		console.error("❌ Error fetching booking:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while fetching the booking" }, { status: 500 });
	}
}

export async function PATCH(request: NextRequest, context: RouteContext) {
	try {
		await requireAuth();

		if (!process.env.MONGODB_URL) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		const { id } = await context.params;
		const { status } = await request.json();

		if (!status || !["pending", "confirmed", "completed", "cancelled"].includes(status)) {
			return NextResponse.json({ success: false, error: "Valid status is required" }, { status: 400 });
		}

		const result = await mongoDBBookingService.updateBookingStatus(id, status);

		if (!result.success) {
			return NextResponse.json({ success: false, error: result.error }, { status: 404 });
		}

		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		if (error.message === "Unauthorized") {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}

		console.error("❌ Error updating booking:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while updating the booking" }, { status: 500 });
	}
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
	try {
		await requireSuperAdmin();

		if (!process.env.MONGODB_URL) {
			return NextResponse.json({ success: false, error: "Server configuration error: MONGODB_URL not set" }, { status: 500 });
		}

		const { id } = await context.params;
		const result = await mongoDBBookingService.deleteBooking(id);

		if (!result.success) {
			return NextResponse.json({ success: false, error: result.error }, { status: 404 });
		}

		return NextResponse.json({ success: true });
	} catch (error: any) {
		if (error.message === "Unauthorized") {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}
		if (error.message === "Forbidden: Super admin access required") {
			return NextResponse.json({ success: false, error: "Super admin access required" }, { status: 403 });
		}

		console.error("❌ Error deleting booking:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while deleting the booking" }, { status: 500 });
	}
}
