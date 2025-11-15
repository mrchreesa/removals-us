"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminAuthProvider, useAdminAuth } from "@/contexts/AdminAuthContext";

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
	const { admin, logout, isSuperAdmin } = useAdminAuth();
	const pathname = usePathname();

	// Don't show header on login, setup pages
	const isAuthPage = pathname === "/admin/login" || pathname === "/admin/setup";

	if (isAuthPage) {
		return <>{children}</>;
	}

	const handleLogout = async () => {
		if (confirm("Are you sure you want to logout?")) {
			await logout();
			window.location.href = "/admin/login";
		}
	};

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Admin Header */}
			<header className="bg-white shadow-sm border-b border-gray-200">
				<div className="max-w-7xl mx-auto px-4 py-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center space-x-8">
							<Link href="/admin" className="text-2xl font-bold text-gray-900">
								Admin Dashboard
							</Link>
							<nav className="flex space-x-4">
								<Link href="/admin/bookings" className={`px-4 py-2 text-sm font-medium rounded-md transition ${pathname === "/admin/bookings" ? "bg-blue-100 text-blue-700" : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"}`}>
									Bookings
								</Link>
								{isSuperAdmin && (
									<Link href="/admin/manage-admins" className={`px-4 py-2 text-sm font-medium rounded-md transition ${pathname === "/admin/manage-admins" ? "bg-blue-100 text-blue-700" : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"}`}>
										Manage Admins
									</Link>
								)}
							</nav>
						</div>
						<div className="flex items-center space-x-4">
							{admin && (
								<div className="flex items-center space-x-3">
									<div className="text-right">
										<p className="text-sm font-medium text-gray-900">{admin.username}</p>
										<p className="text-xs text-gray-500">{admin.role === "super_admin" ? "Super Admin" : "Admin"}</p>
									</div>
									<button onClick={handleLogout} className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition">
										Logout
									</button>
								</div>
							)}
							<Link href="/" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition">
								← Back to Site
							</Link>
						</div>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main>{children}</main>
		</div>
	);
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
	return (
		<AdminAuthProvider>
			<AdminLayoutContent>{children}</AdminLayoutContent>
		</AdminAuthProvider>
	);
}
