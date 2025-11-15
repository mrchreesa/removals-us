"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { AdminWithoutPassword } from "@/services/admin.service";

interface AdminAuthContextType {
	admin: AdminWithoutPassword | null;
	isLoading: boolean;
	isAuthenticated: boolean;
	isSuperAdmin: boolean;
	login: (usernameOrEmail: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
	refreshAuth: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
	const [admin, setAdmin] = useState<AdminWithoutPassword | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	const isAuthenticated = admin !== null;
	const isSuperAdmin = admin?.role === "super_admin";

	const refreshAuth = async () => {
		try {
			const response = await fetch("/api/auth/me");
			const result = await response.json();

			if (result.success) {
				setAdmin(result.data);
			} else {
				setAdmin(null);
			}
		} catch (error) {
			console.error("Failed to refresh auth:", error);
			setAdmin(null);
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		refreshAuth();
	}, []);

	const login = async (usernameOrEmail: string, password: string) => {
		const response = await fetch("/api/auth/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ usernameOrEmail, password }),
		});

		const result = await response.json();

		if (!result.success) {
			throw new Error(result.error || "Login failed");
		}

		setAdmin(result.data);
	};

	const logout = async () => {
		await fetch("/api/auth/logout", { method: "POST" });
		setAdmin(null);
	};

	return <AdminAuthContext.Provider value={{ admin, isLoading, isAuthenticated, isSuperAdmin, login, logout, refreshAuth }}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
	const context = useContext(AdminAuthContext);
	if (context === undefined) {
		throw new Error("useAdminAuth must be used within AdminAuthProvider");
	}
	return context;
}
