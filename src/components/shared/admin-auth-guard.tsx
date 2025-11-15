"use client";

import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

interface AdminAuthGuardProps {
	children: React.ReactNode;
	requireSuperAdmin?: boolean;
}

export default function AdminAuthGuard({ children, requireSuperAdmin = false }: AdminAuthGuardProps) {
	const { isAuthenticated, isSuperAdmin, isLoading, admin } = useAdminAuth();
	const router = useRouter();
	const pathname = usePathname();

	useEffect(() => {
		if (!isLoading) {
			// If not authenticated, redirect to login
			if (!isAuthenticated) {
				router.push(`/admin/login?redirect=${pathname}`);
				return;
			}

			// If super admin is required but user is not super admin
			if (requireSuperAdmin && !isSuperAdmin) {
				router.push("/admin");
				return;
			}
		}
	}, [isAuthenticated, isSuperAdmin, isLoading, router, pathname, requireSuperAdmin]);

	// Show loading state
	if (isLoading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
					<p className="mt-4 text-gray-600 text-lg">Checking authentication...</p>
				</div>
			</div>
		);
	}

	// Show nothing if redirecting
	if (!isAuthenticated) {
		return null;
	}

	// Show nothing if super admin required but user is not super admin
	if (requireSuperAdmin && !isSuperAdmin) {
		return null;
	}

	// User is authenticated and authorized
	return <>{children}</>;
}
