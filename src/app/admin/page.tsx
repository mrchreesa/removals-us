"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminAuthGuard from "@/components/shared/admin-auth-guard";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

export default function AdminHomePage() {
	return (
		<AdminAuthGuard>
			<AdminHomeContent />
		</AdminAuthGuard>
	);
}

function AdminHomeContent() {
	const { isSuperAdmin } = useAdminAuth();
	const [stats, setStats] = useState({
		totalBookings: 0,
		pendingBookings: 0,
		paidBookings: 0,
		totalRevenue: 0,
	});

	useEffect(() => {
		fetchStats();
	}, []);

	const fetchStats = async () => {
		try {
			const response = await fetch("/api/admin/bookings");
			const result = await response.json();

			if (result.success) {
				const bookings = result.data;
				setStats({
					totalBookings: bookings.length,
					pendingBookings: bookings.filter((b: any) => b.status === "pending").length,
					paidBookings: bookings.filter((b: any) => b.paymentStatus === "paid").length,
					totalRevenue: bookings.reduce((sum: number, b: any) => sum + b.totalAmount, 0),
				});
			}
		} catch (error) {
			console.error("Failed to fetch stats:", error);
		}
	};

	return (
		<div className="max-w-7xl mx-auto px-4 py-12">
			<div className="text-center mb-12">
				<h1 className="text-5xl font-bold text-gray-900 mb-4">Welcome to Admin Dashboard</h1>
				<p className="text-xl text-gray-600">Manage your bookings and monitor your business</p>
			</div>

			{/* Quick Stats */}
			<div className={`grid grid-cols-1 ${isSuperAdmin ? "md:grid-cols-4" : "md:grid-cols-3"} gap-6 mb-12`}>
				<div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-blue-500">
					<div className="text-gray-600 text-sm font-medium uppercase tracking-wider mb-2">Total Bookings</div>
					<div className="text-4xl font-bold text-gray-900">{stats.totalBookings}</div>
				</div>
				<div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-yellow-500">
					<div className="text-gray-600 text-sm font-medium uppercase tracking-wider mb-2">Pending</div>
					<div className="text-4xl font-bold text-gray-900">{stats.pendingBookings}</div>
				</div>
				<div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-green-500">
					<div className="text-gray-600 text-sm font-medium uppercase tracking-wider mb-2">Paid</div>
					<div className="text-4xl font-bold text-gray-900">{stats.paidBookings}</div>
				</div>
				{isSuperAdmin && (
					<div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-purple-500">
						<div className="text-gray-600 text-sm font-medium uppercase tracking-wider mb-2">Total Revenue</div>
						<div className="text-4xl font-bold text-gray-900">£{stats.totalRevenue.toFixed(2)}</div>
					</div>
				)}
			</div>

			{/* Quick Actions */}
			<div className="bg-white rounded-lg shadow-lg p-8">
				<h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<Link href="/admin/bookings" className="group block p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200 hover:border-blue-400 transition-all hover:shadow-lg">
						<div className="text-4xl mb-3">📋</div>
						<h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition">View All Bookings</h3>
						<p className="text-gray-600 text-sm">Manage and view all customer bookings</p>
					</Link>

					<Link href="/admin/bookings?status=pending" className="group block p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg border-2 border-yellow-200 hover:border-yellow-400 transition-all hover:shadow-lg">
						<div className="text-4xl mb-3">⏳</div>
						<h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-yellow-600 transition">Pending Bookings</h3>
						<p className="text-gray-600 text-sm">Review bookings waiting for confirmation</p>
					</Link>

					<Link href="/" className="group block p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 hover:border-gray-400 transition-all hover:shadow-lg">
						<div className="text-4xl mb-3">🏠</div>
						<h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-600 transition">Back to Website</h3>
						<p className="text-gray-600 text-sm">Return to the main website</p>
					</Link>
				</div>
			</div>

			{/* System Info */}
			<div className="mt-12 bg-gray-100 rounded-lg p-6 border border-gray-200">
				<h3 className="text-lg font-semibold text-gray-900 mb-4">System Information</h3>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
					<div className="flex items-center">
						<span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
						<span className="text-gray-700">MongoDB Connected</span>
					</div>
					<div className="flex items-center">
						<span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
						<span className="text-gray-700">API Operational</span>
					</div>
				</div>
			</div>
		</div>
	);
}
