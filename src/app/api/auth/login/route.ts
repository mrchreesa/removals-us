import { NextRequest, NextResponse } from "next/server";
import { AdminService } from "@/services/admin.service";
import { getSession } from "@/lib/session";

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const { usernameOrEmail, password } = body;

		if (!usernameOrEmail || !password) {
			return NextResponse.json({ success: false, error: "Username/email and password are required" }, { status: 400 });
		}

		// Authenticate admin
		const admin = await AdminService.authenticate(usernameOrEmail, password);

		if (!admin) {
			return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 });
		}

		// Create session
		const session = await getSession();
		session.admin = admin;
		session.isLoggedIn = true;
		await session.save();

		return NextResponse.json({
			success: true,
			data: admin,
		});
	} catch (error: any) {
		console.error("Login error:", error);
		return NextResponse.json({ success: false, error: error.message || "Failed to login" }, { status: 500 });
	}
}
