"use client";

import { useEffect, useState } from "react";
import { AdminWithoutPassword } from "@/services/admin.service";
import AdminAuthGuard from "@/components/shared/admin-auth-guard";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

export default function ManageAdminsPage() {
	return (
		<AdminAuthGuard requireSuperAdmin={true}>
			<ManageAdminsContent />
		</AdminAuthGuard>
	);
}

function ManageAdminsContent() {
	const [admins, setAdmins] = useState<AdminWithoutPassword[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [showAddModal, setShowAddModal] = useState(false);
	const { admin: currentAdmin } = useAdminAuth();

	// Add Admin Form State
	const [newAdmin, setNewAdmin] = useState({
		username: "",
		email: "",
		password: "",
		role: "admin" as "admin" | "super_admin",
	});

	useEffect(() => {
		fetchAdmins();
	}, []);

	const fetchAdmins = async () => {
		try {
			setLoading(true);
			const response = await fetch("/api/admin/admins");
			const result = await response.json();

			if (result.success) {
				setAdmins(result.data);
			} else {
				setError(result.error || "Failed to fetch admins");
			}
		} catch (err: any) {
			setError(err.message || "An error occurred");
		} finally {
			setLoading(false);
		}
	};

	const handleAddAdmin = async (e: React.FormEvent) => {
		e.preventDefault();

		try {
			const response = await fetch("/api/admin/admins", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(newAdmin),
			});

			const result = await response.json();

			if (result.success) {
				await fetchAdmins();
				setShowAddModal(false);
				setNewAdmin({ username: "", email: "", password: "", role: "admin" });
				alert("Admin added successfully!");
			} else {
				alert("Failed to add admin: " + result.error);
			}
		} catch (err: any) {
			alert("Error adding admin: " + err.message);
		}
	};

	const handleDeleteAdmin = async (adminId: string) => {
		if (!confirm("Are you sure you want to delete this admin?")) return;

		try {
			const response = await fetch(`/api/admin/admins?id=${adminId}`, {
				method: "DELETE",
			});

			const result = await response.json();

			if (result.success) {
				await fetchAdmins();
				alert("Admin deleted successfully!");
			} else {
				alert("Failed to delete admin: " + result.error);
			}
		} catch (err: any) {
			alert("Error deleting admin: " + err.message);
		}
	};

	const handleChangeRole = async (adminId: string, newRole: "admin" | "super_admin") => {
		if (!confirm(`Are you sure you want to change this admin's role to ${newRole}?`)) return;

		try {
			const response = await fetch("/api/admin/admins", {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ adminId, role: newRole }),
			});

			const result = await response.json();

			if (result.success) {
				await fetchAdmins();
				alert("Role updated successfully!");
			} else {
				alert("Failed to update role: " + result.error);
			}
		} catch (err: any) {
			alert("Error updating role: " + err.message);
		}
	};

	const formatDate = (dateString: string | Date) => {
		return new Date(dateString).toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
					<p className="mt-4 text-gray-600 text-lg">Loading admins...</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="bg-red-50 border border-red-300 rounded-lg p-6 max-w-md">
					<h2 className="text-red-800 text-xl font-semibold mb-2">Error</h2>
					<p className="text-red-600">{error}</p>
					<button onClick={fetchAdmins} className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
						Retry
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 py-8">
				{/* Header */}
				<div className="mb-8 flex justify-between items-center">
					<div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">Manage Admins</h1>
						<p className="text-gray-600">Add, remove, and manage admin users</p>
					</div>
					<button onClick={() => setShowAddModal(true)} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
						+ Add New Admin
					</button>
				</div>

				{/* Admins List */}
				<div className="bg-white rounded-lg shadow overflow-hidden">
					<div className="px-6 py-4 border-b border-gray-200">
						<h2 className="text-xl font-semibold text-gray-900">Admin Users ({admins.length})</h2>
					</div>

					{admins.length === 0 ? (
						<div className="p-12 text-center text-gray-500">
							<p className="text-lg">No admins found</p>
						</div>
					) : (
						<div className="overflow-x-auto">
							<table className="w-full">
								<thead className="bg-gray-50">
									<tr>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
									</tr>
								</thead>
								<tbody className="bg-white divide-y divide-gray-200">
									{admins.map((admin) => (
										<tr key={admin._id} className="hover:bg-gray-50">
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="text-sm font-medium text-gray-900">
													{admin.username}
													{admin._id === currentAdmin?._id && <span className="ml-2 text-xs text-blue-600 font-semibold">(You)</span>}
												</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="text-sm text-gray-600">{admin.email}</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${admin.role === "super_admin" ? "bg-purple-100 text-purple-800" : "bg-green-100 text-green-800"}`}>{admin.role === "super_admin" ? "Super Admin" : "Admin"}</span>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="text-sm text-gray-600">{formatDate(admin.createdAt)}</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="text-sm text-gray-600">{admin.lastLogin ? formatDate(admin.lastLogin) : "Never"}</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
												{admin._id !== currentAdmin?._id && (
													<div className="flex gap-2">
														{admin.role === "admin" ? (
															<button onClick={() => handleChangeRole(admin._id, "super_admin")} className="text-purple-600 hover:text-purple-900">
																Promote
															</button>
														) : (
															<button onClick={() => handleChangeRole(admin._id, "admin")} className="text-blue-600 hover:text-blue-900">
																Demote
															</button>
														)}
														<button onClick={() => handleDeleteAdmin(admin._id)} className="text-red-600 hover:text-red-900">
															Delete
														</button>
													</div>
												)}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</div>
			</div>

			{/* Add Admin Modal */}
			{showAddModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-lg shadow-xl max-w-md w-full">
						<div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
							<h2 className="text-xl font-bold text-gray-900">Add New Admin</h2>
							<button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">
								×
							</button>
						</div>

						<form onSubmit={handleAddAdmin} className="p-6 space-y-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
								<input type="text" value={newAdmin.username} onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter username" />
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
								<input type="email" value={newAdmin.email} onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter email" />
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
								<input type="password" value={newAdmin.password} onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })} required minLength={8} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="At least 8 characters" />
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
								<select value={newAdmin.role} onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value as "admin" | "super_admin" })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
									<option value="admin">Admin (View Only)</option>
									<option value="super_admin">Super Admin (Full Access)</option>
								</select>
							</div>

							<div className="flex gap-3 pt-4">
								<button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
									Cancel
								</button>
								<button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
									Add Admin
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}
