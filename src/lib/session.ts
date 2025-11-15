import { getIronSession, IronSession, SessionOptions } from "iron-session";
import { cookies } from "next/headers";
import { AdminWithoutPassword } from "@/services/admin.service";

export interface SessionData {
	admin?: AdminWithoutPassword;
	isLoggedIn: boolean;
}

// Generate a secure session password using: openssl rand -base64 32
const sessionPassword = process.env.SESSION_SECRET || "complex_password_at_least_32_characters_long_change_this_in_production";

if (!process.env.SESSION_SECRET && process.env.NODE_ENV === "production") {
	console.warn("⚠️  Warning: SESSION_SECRET is not set in production environment!");
}

export const sessionOptions: SessionOptions = {
	password: sessionPassword,
	cookieName: "admin_session",
	cookieOptions: {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		maxAge: 60 * 60 * 24 * 7, // 7 days
		path: "/",
	},
};

export async function getSession(): Promise<IronSession<SessionData>> {
	const cookieStore = await cookies();
	return getIronSession<SessionData>(cookieStore, sessionOptions);
}

export async function requireAuth(): Promise<AdminWithoutPassword> {
	const session = await getSession();

	if (!session.isLoggedIn || !session.admin) {
		throw new Error("Unauthorized");
	}

	return session.admin;
}

export async function requireSuperAdmin(): Promise<AdminWithoutPassword> {
	const admin = await requireAuth();

	if (admin.role !== "super_admin") {
		throw new Error("Forbidden: Super admin access required");
	}

	return admin;
}
