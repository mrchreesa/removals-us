import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	try {
		const bookingData = await request.json();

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
			console.error("Strapi API error response:", JSON.stringify(errorData, null, 2));
			console.error("Request data was:", JSON.stringify(bookingData, null, 2));
			return NextResponse.json(
				{
					success: false,
					error: errorData.error?.message || errorData.message || "Failed to create booking",
					details: errorData,
				},
				{ status: response.status }
			);
		}

		const result = await response.json();
		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		console.error("Error creating booking:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while creating the booking" }, { status: 500 });
	}
}
