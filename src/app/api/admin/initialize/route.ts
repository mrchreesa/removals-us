import { NextRequest, NextResponse } from "next/server";
import { AdminService } from "@/services/admin.service";

// POST - Initialize first super admin (only works if no admins exist)
export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const { username, email, password } = body;

		if (!username || !email || !password) {
			return NextResponse.json({ success: false, error: "All fields are required" }, { status: 400 });
		}

		const admin = await AdminService.initializeSuperAdmin(username, email, password);

		return NextResponse.json({
			success: true,
			data: admin,
			message: "Super admin initialized successfully",
		});
	} catch (error: any) {
		console.error("Initialize super admin error:", error);
		return NextResponse.json({ success: false, error: error.message || "Failed to initialize super admin" }, { status: 500 });
	}
}
