import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	try {
		const bookingData = await request.json();

		// Validate required environment variables
		const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
		const strapiToken = process.env.STRAPI_API_TOKEN;

		console.log("🔧 Environment check:");
		console.log("  - NEXT_PUBLIC_STRAPI_URL:", strapiUrl ? `${strapiUrl} (✓)` : "❌ MISSING");
		console.log("  - STRAPI_API_TOKEN:", strapiToken ? `${strapiToken.substring(0, 20)}... (✓)` : "❌ MISSING");

		if (!strapiUrl || !strapiToken) {
			return NextResponse.json({ success: false, error: "Server configuration error" }, { status: 500 });
		}

		// Make request to Strapi
		const strapiEndpoint = `${strapiUrl}/api/bookings`;
		console.log("🎯 Calling Strapi endpoint:", strapiEndpoint);
		console.log("📤 Request body:", JSON.stringify({ data: bookingData }, null, 2));

		const response = await fetch(strapiEndpoint, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Authorization": `Bearer ${strapiToken}`,
			},
			body: JSON.stringify({ data: bookingData }),
		});

		console.log("📡 Strapi response status:", response.status, response.statusText);

		if (!response.ok) {
			// Try to parse as JSON, but handle plain text responses too
			const responseText = await response.text();
			console.error("❌ Strapi API error response (raw):", responseText);
			console.error("Request data was:", JSON.stringify(bookingData, null, 2));

			let errorData;
			try {
				errorData = JSON.parse(responseText);
			} catch (e) {
				// Response is not JSON (probably HTML or plain text "Not Found")
				return NextResponse.json(
					{
						success: false,
						error: `Strapi API error: ${response.status} ${response.statusText}`,
						details: { rawResponse: responseText, endpoint: strapiEndpoint },
					},
					{ status: response.status }
				);
			}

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
		try {
			console.log("✅ Booking created in Strapi:", JSON.stringify(result, null, 2));
			console.log("➡️ Using booking id:", result?.data?.id);
		} catch {}
		return NextResponse.json({ success: true, data: result.data });
	} catch (error: any) {
		console.error("Error creating booking:", error);
		return NextResponse.json({ success: false, error: error.message || "An error occurred while creating the booking" }, { status: 500 });
	}
}
