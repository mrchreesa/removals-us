import { NextRequest, NextResponse } from "next/server";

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

interface BookingData {
	customer_name: string;
	customer_email: string;
	customer_phone: number;
	pickup_address: AddressComponent;
	dropoff_address: AddressComponent;
	service_details: (CourierServiceDetails | RemovalServiceDetails)[];
	datetime: string;
	booking_status: "Pending" | "Confirmed" | "In Progress" | "Completed" | "Cancelled";
	total_price?: number;
}

export async function POST(request: NextRequest) {
	try {
		const bookingData: BookingData = await request.json();

		// Validate required environment variables
		const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
		const strapiToken = process.env.STRAPI_API_TOKEN;

		if (!strapiUrl || !strapiToken) {
			return NextResponse.json({ success: false, error: "Server configuration error" }, { status: 500 });
		}

		// Make request to Strapi
		const response = await fetch(`${strapiUrl}/api/bookings`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Authorization": `Bearer ${strapiToken}`,
			},
			body: JSON.stringify({ data: bookingData }),
		});

		if (!response.ok) {
			const errorData = await response.json();
			return NextResponse.json({ success: false, error: errorData.error?.message || "Failed to create booking" }, { status: response.status });
		}

		const result = await response.json();
		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		console.error("Error creating booking:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while creating the booking" }, { status: 500 });
	}
}
