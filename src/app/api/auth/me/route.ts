import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET() {
	try {
		const session = await getSession();

		if (!session.isLoggedIn || !session.admin) {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}

		return NextResponse.json({
			success: true,
			data: session.admin,
		});
	} catch (error: any) {
		console.error("Get current user error:", error);
		return NextResponse.json({ success: false, error: error.message || "Failed to get current user" }, { status: 500 });
	}
}
