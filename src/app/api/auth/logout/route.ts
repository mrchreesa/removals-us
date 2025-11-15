import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function POST() {
	try {
		const session = await getSession();
		session.destroy();

		return NextResponse.json({ success: true });
	} catch (error: any) {
		console.error("Logout error:", error);
		return NextResponse.json({ success: false, error: error.message || "Failed to logout" }, { status: 500 });
	}
}
