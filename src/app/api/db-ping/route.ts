import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

/**
 * Ping endpoint to keep the database connection alive
 * This can be called periodically (e.g., every 5 minutes) to prevent connection timeouts
 */
export async function GET() {
	try {
		const db = await getDatabase();

		// Simple ping operation - runs a lightweight command to check connection
		await db.admin().ping();

		return NextResponse.json({
			success: true,
			message: "Database connection is alive",
			timestamp: new Date().toISOString(),
		});
	} catch (error: any) {
		console.error("Database ping error:", error);
		return NextResponse.json(
			{
				success: false,
				error: error.message || "Failed to ping database",
				timestamp: new Date().toISOString(),
			},
			{ status: 500 }
		);
	}
}
