import { getIronSession, IronSession, SessionOptions } from "iron-session";
import { cookies } from "next/headers";
import { AdminWithoutPassword } from "@/services/admin.service";

export interface SessionData {
	admin?: AdminWithoutPassword;
	isLoggedIn: boolean;
}

const baseSessionOptions: Omit<SessionOptions, "password"> = {
	cookieName: "admin_session",
	cookieOptions: {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		maxAge: 60 * 60 * 24 * 7, // 7 days
		path: "/",
	},
};

function getSessionPassword() {
	const sessionPassword = process.env.SESSION_SECRET;

	if (!sessionPassword) {
		throw new Error("SESSION_SECRET is required");
	}

	if (sessionPassword.length < 32) {
		throw new Error("SESSION_SECRET must be at least 32 characters long");
	}

	return sessionPassword;
}

export async function getSession(): Promise<IronSession<SessionData>> {
	const cookieStore = await cookies();
	return getIronSession<SessionData>(cookieStore, {
		...baseSessionOptions,
		password: getSessionPassword(),
	});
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
