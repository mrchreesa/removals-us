import { NextRequest, NextResponse } from "next/server";
import { AdminService } from "@/services/admin.service";
import { requireSuperAdmin, requireAuth } from "@/lib/session";

// GET all admins (any authenticated admin can view)
export async function GET() {
	try {
		await requireAuth();

		const admins = await AdminService.getAllAdmins();

		return NextResponse.json({
			success: true,
			data: admins,
		});
	} catch (error: any) {
		console.error("Get admins error:", error);
		if (error.message === "Unauthorized") {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}
		return NextResponse.json({ success: false, error: error.message || "Failed to get admins" }, { status: 500 });
	}
}

// POST - Create new admin (super admin only)
export async function POST(request: NextRequest) {
	try {
		const currentAdmin = await requireSuperAdmin();

		const body = await request.json();
		const { username, email, password, role } = body;

		if (!username || !email || !password || !role) {
			return NextResponse.json({ success: false, error: "All fields are required" }, { status: 400 });
		}
		if (password.length < 8) {
			return NextResponse.json({ success: false, error: "Password must be at least 8 characters long" }, { status: 400 });
		}

		if (role !== "admin" && role !== "super_admin") {
			return NextResponse.json({ success: false, error: "Invalid role" }, { status: 400 });
		}

		const newAdmin = await AdminService.createAdmin({
			username,
			email,
			password,
			role,
			createdBy: currentAdmin._id,
		});

		return NextResponse.json({
			success: true,
			data: newAdmin,
		});
	} catch (error: any) {
		console.error("Create admin error:", error);
		if (error.message === "Unauthorized") {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}
		if (error.message === "Forbidden: Super admin access required") {
			return NextResponse.json({ success: false, error: "Super admin access required" }, { status: 403 });
		}
		if (error.message === "Username or email already exists" || error.message.startsWith("Password must be at least")) {
			return NextResponse.json({ success: false, error: error.message }, { status: 400 });
		}
		return NextResponse.json({ success: false, error: error.message || "Failed to create admin" }, { status: 500 });
	}
}

// DELETE - Delete admin (super admin only)
export async function DELETE(request: NextRequest) {
	try {
		await requireSuperAdmin();

		const { searchParams } = new URL(request.url);
		const adminId = searchParams.get("id");

		if (!adminId) {
			return NextResponse.json({ success: false, error: "Admin ID is required" }, { status: 400 });
		}

		const deleted = await AdminService.deleteAdmin(adminId);

		if (!deleted) {
			return NextResponse.json({ success: false, error: "Admin not found" }, { status: 404 });
		}

		return NextResponse.json({
			success: true,
			message: "Admin deleted successfully",
		});
	} catch (error: any) {
		console.error("Delete admin error:", error);
		if (error.message === "Unauthorized") {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}
		if (error.message === "Forbidden: Super admin access required") {
			return NextResponse.json({ success: false, error: "Super admin access required" }, { status: 403 });
		}
		return NextResponse.json({ success: false, error: error.message || "Failed to delete admin" }, { status: 500 });
	}
}

// PATCH - Update admin role (super admin only)
export async function PATCH(request: NextRequest) {
	try {
		await requireSuperAdmin();

		const body = await request.json();
		const { adminId, role } = body;

		if (!adminId || !role) {
			return NextResponse.json({ success: false, error: "Admin ID and role are required" }, { status: 400 });
		}

		if (role !== "admin" && role !== "super_admin") {
			return NextResponse.json({ success: false, error: "Invalid role" }, { status: 400 });
		}

		const updated = await AdminService.updateAdminRole(adminId, role);

		if (!updated) {
			return NextResponse.json({ success: false, error: "Admin not found" }, { status: 404 });
		}

		return NextResponse.json({
			success: true,
			message: "Admin role updated successfully",
		});
	} catch (error: any) {
		console.error("Update admin error:", error);
		if (error.message === "Unauthorized") {
			return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
		}
		if (error.message === "Forbidden: Super admin access required") {
			return NextResponse.json({ success: false, error: "Super admin access required" }, { status: 403 });
		}
		return NextResponse.json({ success: false, error: error.message || "Failed to update admin" }, { status: 500 });
	}
}
