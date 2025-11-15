"use client";

import { useEffect, useState } from "react";
import { CourierBooking, RemovalBooking } from "@/services/mongodb-booking.service";
import AdminAuthGuard from "@/components/shared/admin-auth-guard";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

type Booking = (CourierBooking | RemovalBooking) & { _id: string };

export default function AdminBookingsPage() {
	return (
		<AdminAuthGuard>
			<AdminBookingsContent />
		</AdminAuthGuard>
	);
}

function AdminBookingsContent() {
	const { isSuperAdmin } = useAdminAuth();
	const [bookings, setBookings] = useState<Booking[]>([]);
	const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

	// Filters
	const [serviceTypeFilter, setServiceTypeFilter] = useState<string>("all");
	const [statusFilter, setStatusFilter] = useState<string>("all");
	const [searchQuery, setSearchQuery] = useState("");

	useEffect(() => {
		fetchBookings();
	}, []);

	useEffect(() => {
		applyFilters();
	}, [bookings, serviceTypeFilter, statusFilter, searchQuery]);

	const fetchBookings = async () => {
		try {
			setLoading(true);
			const response = await fetch("/api/bookings-mongo");
			const result = await response.json();

			if (result.success) {
				setBookings(result.data);
			} else {
				setError(result.error || "Failed to fetch bookings");
			}
		} catch (err: any) {
			setError(err.message || "An error occurred");
		} finally {
			setLoading(false);
		}
	};

	const applyFilters = () => {
		let filtered = [...bookings];

		// Filter by service type
		if (serviceTypeFilter !== "all") {
			filtered = filtered.filter((b) => b.serviceType === serviceTypeFilter);
		}

		// Filter by status
		if (statusFilter !== "all") {
			filtered = filtered.filter((b) => b.status === statusFilter);
		}

		// Filter by search query (name, email, phone)
		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter((b) => b.name.toLowerCase().includes(query) || b.email.toLowerCase().includes(query) || b.phone.toLowerCase().includes(query));
		}

		setFilteredBookings(filtered);
	};

	const updateBookingStatus = async (bookingId: string, newStatus: string) => {
		try {
			const response = await fetch(`/api/bookings-mongo?id=${bookingId}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ status: newStatus }),
			});

			const result = await response.json();

			if (result.success) {
				// Update local state
				setBookings((prev) => prev.map((b) => (b._id === bookingId ? { ...b, status: newStatus as any } : b)));
				if (selectedBooking && selectedBooking._id === bookingId) {
					setSelectedBooking({ ...selectedBooking, status: newStatus as any });
				}
			} else {
				alert("Failed to update status: " + result.error);
			}
		} catch (err: any) {
			alert("Error updating status: " + err.message);
		}
	};

	const deleteBooking = async (bookingId: string) => {
		if (!confirm("Are you sure you want to delete this booking?")) return;

		try {
			const response = await fetch(`/api/bookings-mongo?id=${bookingId}`, {
				method: "DELETE",
			});

			const result = await response.json();

			if (result.success) {
				setBookings((prev) => prev.filter((b) => b._id !== bookingId));
				setSelectedBooking(null);
			} else {
				alert("Failed to delete booking: " + result.error);
			}
		} catch (err: any) {
			alert("Error deleting booking: " + err.message);
		}
	};

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
		});
	};

	const formatDateTime = (dateString: string) => {
		return new Date(dateString).toLocaleString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const getStatusColor = (status: string) => {
		switch (status) {
			case "pending":
				return "bg-yellow-100 text-yellow-800 border-yellow-300";
			case "confirmed":
				return "bg-blue-100 text-blue-800 border-blue-300";
			case "completed":
				return "bg-green-100 text-green-800 border-green-300";
			case "cancelled":
				return "bg-red-100 text-red-800 border-red-300";
			default:
				return "bg-gray-100 text-gray-800 border-gray-300";
		}
	};

	const getServiceTypeColor = (serviceType: string) => {
		return serviceType === "courier" ? "bg-purple-100 text-purple-800 border-purple-300" : "bg-indigo-100 text-indigo-800 border-indigo-300";
	};

	const getPaymentStatusColor = (paymentStatus?: string) => {
		switch (paymentStatus) {
			case "paid":
				return "bg-green-100 text-green-800 border-green-300";
			case "unpaid":
				return "bg-gray-100 text-gray-800 border-gray-300";
			case "failed":
				return "bg-red-100 text-red-800 border-red-300";
			case "refunded":
				return "bg-orange-100 text-orange-800 border-orange-300";
			default:
				return "bg-gray-100 text-gray-600 border-gray-300";
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
					<p className="mt-4 text-gray-600 text-lg">Loading bookings...</p>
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
					<button onClick={fetchBookings} className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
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
				<div className="mb-8">
					<h1 className="text-4xl font-bold text-gray-900 mb-2">Bookings Dashboard</h1>
					<p className="text-gray-600">Manage and view all your bookings</p>
				</div>

				{/* Stats Cards */}
				<div className={`grid grid-cols-1 ${isSuperAdmin ? "md:grid-cols-4" : "md:grid-cols-3"} gap-6 mb-8`}>
					<div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
						<div className="text-gray-600 text-sm font-medium">Total Bookings</div>
						<div className="text-3xl font-bold text-gray-900 mt-2">{bookings.length}</div>
					</div>
					<div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
						<div className="text-gray-600 text-sm font-medium">Pending</div>
						<div className="text-3xl font-bold text-gray-900 mt-2">{bookings.filter((b) => b.status === "pending").length}</div>
					</div>
					<div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
						<div className="text-gray-600 text-sm font-medium">Paid</div>
						<div className="text-3xl font-bold text-gray-900 mt-2">{bookings.filter((b) => (b as any).paymentStatus === "paid").length}</div>
					</div>
					{isSuperAdmin && (
						<div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
							<div className="text-gray-600 text-sm font-medium">Total Revenue</div>
							<div className="text-3xl font-bold text-gray-900 mt-2">£{bookings.reduce((sum, b) => sum + b.totalAmount, 0).toFixed(2)}</div>
						</div>
					)}
				</div>

				{/* Filters */}
				<div className="bg-white rounded-lg shadow p-6 mb-6">
					<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
							<input type="text" placeholder="Name, email, or phone..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
							<select value={serviceTypeFilter} onChange={(e) => setServiceTypeFilter(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
								<option value="all">All Services</option>
								<option value="courier">Courier</option>
								<option value="home-removals">Home Removals</option>
							</select>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
							<select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
								<option value="all">All Statuses</option>
								<option value="pending">Pending (Unpaid)</option>
								<option value="confirmed">Confirmed (Paid)</option>
							</select>
						</div>
						<div className="flex items-end">
							<button
								onClick={() => {
									setServiceTypeFilter("all");
									setStatusFilter("all");
									setSearchQuery("");
								}}
								className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
							>
								Clear Filters
							</button>
						</div>
					</div>
				</div>

				{/* Bookings List */}
				<div className="bg-white rounded-lg shadow overflow-hidden">
					<div className="px-6 py-4 border-b border-gray-200">
						<h2 className="text-xl font-semibold text-gray-900">Bookings ({filteredBookings.length})</h2>
					</div>

					{filteredBookings.length === 0 ? (
						<div className="p-12 text-center text-gray-500">
							<p className="text-lg">No bookings found</p>
							<p className="text-sm mt-2">Try adjusting your filters</p>
						</div>
					) : (
						<div className="overflow-x-auto">
							<table className="w-full">
								<thead className="bg-gray-50">
									<tr>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Route</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
									</tr>
								</thead>
								<tbody className="bg-white divide-y divide-gray-200">
									{filteredBookings.map((booking) => (
										<tr key={booking._id} className="hover:bg-gray-50">
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="text-sm font-medium text-gray-900">{booking.name}</div>
												<div className="text-sm text-gray-500">{booking.email}</div>
												<div className="text-sm text-gray-500">{booking.phone}</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${getServiceTypeColor(booking.serviceType)}`}>{booking.serviceType === "courier" ? "Courier" : "Home Removals"}</span>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="text-sm text-gray-900">{booking.serviceType === "courier" ? formatDate((booking as CourierBooking).movingDate) : formatDate((booking as RemovalBooking).date)}</div>
												<div className="text-sm text-gray-500">Created: {formatDateTime(booking.createdAt.toString())}</div>
											</td>
											<td className="px-6 py-4">
												<div className="text-sm text-gray-900 max-w-xs">
													<div className="truncate">📍 {booking.pickupLocation}</div>
													<div className="truncate">📍 {booking.deliveryLocation}</div>
												</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${getStatusColor(booking.status)}`}>{booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${getPaymentStatusColor((booking as any).paymentStatus)}`}>{(booking as any).paymentStatus ? (booking as any).paymentStatus.charAt(0).toUpperCase() + (booking as any).paymentStatus.slice(1) : "Unpaid"}</span>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="text-sm font-medium text-gray-900">£{booking.totalAmount.toFixed(2)}</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
												<button onClick={() => setSelectedBooking(booking)} className="text-blue-600 hover:text-blue-900">
													View
												</button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</div>
			</div>

			{/* Booking Details Modal */}
			{selectedBooking && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
						<div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
							<h2 className="text-2xl font-bold text-gray-900">Booking Details</h2>
							<button onClick={() => setSelectedBooking(null)} className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full p-2 transition">
								<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
								</svg>
							</button>
						</div>

						<div className="p-6 space-y-6">
							{/* Status Update */}
							<div className="bg-gray-50 p-4 rounded-lg">
								<label className="block text-sm font-medium text-gray-700 mb-2">Update Status</label>
								<div className="flex gap-2">
									{["pending", "confirmed"].map((status) => (
										<button key={status} onClick={() => updateBookingStatus(selectedBooking._id, status)} className={`px-4 py-2 rounded text-sm font-medium transition ${selectedBooking.status === status ? getStatusColor(status) + " border-2" : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"}`}>
											{status.charAt(0).toUpperCase() + status.slice(1)}
										</button>
									))}
								</div>
							</div>

							{/* Customer Information */}
							<div>
								<h3 className="text-lg font-semibold text-gray-900 mb-3">Customer Information</h3>
								<div className="grid grid-cols-2 gap-4">
									<div>
										<p className="text-sm !text-gray-500">Name</p>
										<p className="text-sm font-medium !text-gray-900">{selectedBooking.name}</p>
									</div>
									<div>
										<p className="text-sm !text-gray-500">Email</p>
										<p className="text-sm font-medium !text-gray-900">{selectedBooking.email}</p>
									</div>
									<div>
										<p className="text-sm !text-gray-500">Phone</p>
										<p className="text-sm font-medium !text-gray-900">{selectedBooking.phone}</p>
									</div>
									<div>
										<p className="text-sm !text-gray-500">Service Type</p>
										<p className="text-sm font-medium !text-gray-900">{selectedBooking.serviceType === "courier" ? "Courier" : "Home Removals"}</p>
									</div>
								</div>
							</div>

							{/* Payment Information */}
							<div>
								<h3 className="text-lg font-semibold !text-gray-900 mb-3">Payment Information</h3>
								<div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
									<div className="grid grid-cols-2 gap-4">
										<div>
											<p className="text-sm !text-gray-500">Payment Status</p>
											<span className={`inline-block mt-1 px-3 py-1 text-xs font-semibold rounded-full border ${getPaymentStatusColor((selectedBooking as any).paymentStatus)}`}>{(selectedBooking as any).paymentStatus ? (selectedBooking as any).paymentStatus.charAt(0).toUpperCase() + (selectedBooking as any).paymentStatus.slice(1) : "Unpaid"}</span>
										</div>
										{(selectedBooking as any).paymentIntentId && (
											<div>
												<p className="text-sm !text-gray-500">Payment Intent ID</p>
												<p className="text-xs font-mono text-gray-900 mt-1">{(selectedBooking as any).paymentIntentId}</p>
											</div>
										)}

										{(selectedBooking as any).amountPaid !== undefined && (
											<div>
												<p className="text-sm !text-gray-500">Amount Paid</p>
												<p className="text-sm font-medium text-gray-900 mt-1">
													£{(selectedBooking as any).amountPaid.toFixed(2)} {(selectedBooking as any).currency?.toUpperCase()}
												</p>
											</div>
										)}
										{(selectedBooking as any).paidAt && (
											<div>
												<p className="text-sm !text-gray-500">Paid At</p>
												<p className="text-sm font-medium text-gray-900 mt-1">{formatDateTime((selectedBooking as any).paidAt.toString())}</p>
											</div>
										)}
										{(selectedBooking as any).stripeSessionId && (
											<div>
												<p className="text-sm !text-gray-500">Stripe Session ID</p>
												<p className="text-xs font-mono text-gray-900 mt-1">{(selectedBooking as any).stripeSessionId}</p>
											</div>
										)}
										{(selectedBooking as any).paymentFailureReason && (
											<div className="col-span-2">
												<p className="text-sm !text-gray-500">Failure Reason</p>
												<p className="text-sm text-red-600 mt-1">{(selectedBooking as any).paymentFailureReason}</p>
											</div>
										)}
									</div>
								</div>
							</div>

							{/* Location Details */}
							<div>
								<h3 className="text-lg font-semibold !text-gray-900 mb-3">Location Details</h3>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<div className="space-y-2">
										<p className="text-sm font-medium !text-gray-700">Pickup</p>
										<p className="text-sm !text-gray-900">{selectedBooking.pickupLocation}</p>
										<p className="text-sm !text-gray-900">
											Floor: {selectedBooking.pickupFloor} (Lift: {selectedBooking.pickupLiftAvailable ? "Yes" : "No"})
										</p>
									</div>
									<div className="space-y-2">
										<p className="text-sm font-medium !text-gray-700">Delivery</p>
										<p className="text-sm !text-gray-900">{selectedBooking.deliveryLocation}</p>
										<p className="text-sm !text-gray-900">
											Floor: {selectedBooking.deliveryFloor} (Lift: {selectedBooking.deliveryLiftAvailable ? "Yes" : "No"})
										</p>
									</div>
								</div>
								{selectedBooking.routeDistance && <p className="text-sm !text-gray-900 mt-2">Distance: {selectedBooking.routeDistance.toFixed(2)} miles</p>}
							</div>

							{/* Service-Specific Details */}
							{selectedBooking.serviceType === "courier" ? (
								<div>
									<h3 className="text-lg font-semibold !text-gray-900 mb-3">Courier Details</h3>
									<div className="space-y-3">
										<div>
											<p className="text-sm !text-gray-900">Moving Date & Time</p>
											<p className="text-sm font-medium !text-gray-900">
												{formatDate((selectedBooking as CourierBooking).movingDate)} - {(selectedBooking as CourierBooking).movingTime}
											</p>
										</div>
										<div>
											<p className="text-sm !text-gray-900 mb-2">Items</p>
											<div className="space-y-1">
												{(selectedBooking as CourierBooking).selectedItems.map((item, idx) => (
													<div key={idx} className="text-sm bg-gray-50 !text-gray-900 px-3 py-2 rounded flex justify-between">
														<span>
															{item.category} - {item.item}
														</span>
														<span className="font-medium">Qty: {item.quantity}</span>
													</div>
												))}
											</div>
										</div>
										<div className="grid grid-cols-2 gap-4">
											<div>
												<p className="text-sm !text-gray-900">Additional Help</p>
												<p className="text-sm font-medium !text-gray-900">{(selectedBooking as CourierBooking).additionalHelp ? "Yes" : "No"}</p>
											</div>
											<div>
												<p className="text-sm !text-gray-900">Parking Available</p>
												<p className="text-sm font-medium !text-gray-900">
													{selectedBooking.parkingAvailable ? "Yes" : "No"}
													{!selectedBooking.parkingAvailable && selectedBooking.parkingDistance > 0 && ` (${selectedBooking.parkingDistance}m)`}
												</p>
											</div>
										</div>
									</div>
								</div>
							) : (
								<div>
									<h3 className="text-lg font-semibold !text-gray-900 mb-3">Removal Details</h3>
									<div className="grid grid-cols-2 gap-4">
										<div>
											<p className="text-sm !text-gray-900">Date</p>
											<p className="text-sm font-medium !text-gray-900">{formatDate((selectedBooking as RemovalBooking).date)}</p>
										</div>
										<div>
											<p className="text-sm !text-gray-900">Time Slot</p>
											<p className="text-sm font-medium !text-gray-900">
												{(selectedBooking as RemovalBooking).timeSlot}
												{(selectedBooking as RemovalBooking).exactTime && ` - ${(selectedBooking as RemovalBooking).exactTime}`}
											</p>
										</div>
										<div>
											<p className="text-sm !text-gray-900">Duration</p>
											<p className="text-sm font-medium !text-gray-900">{(selectedBooking as RemovalBooking).hours} hours</p>
										</div>
										<div>
											<p className="text-sm !text-gray-900">Number of Movers</p>
											<p className="text-sm font-medium !text-gray-900">{(selectedBooking as RemovalBooking).men} men</p>
										</div>
									</div>
								</div>
							)}

							{/* Special Instructions */}
							{selectedBooking.specialInstructions && (
								<div>
									<h3 className="text-lg font-semibold !text-gray-900 mb-2">Special Instructions</h3>
									<p className="text-sm !text-gray-900 bg-gray-50 p-3 rounded">{selectedBooking.specialInstructions}</p>
								</div>
							)}

							{/* Pricing Breakdown */}
							<div>
								<h3 className="text-lg font-semibold !text-gray-900 mb-3">Pricing Breakdown</h3>
								<div className="bg-gray-50 p-4 rounded-lg space-y-2">
									{selectedBooking.serviceType === "courier" ? (
										<>
											{(selectedBooking as CourierBooking).pricingBreakdown.itemsTotal && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-600">Items Total</span>
													<span className="font-medium">£{(selectedBooking as CourierBooking).pricingBreakdown.itemsTotal!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as CourierBooking).pricingBreakdown.floorCharges && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Floor Charges</span>
													<span className="font-medium">£{(selectedBooking as CourierBooking).pricingBreakdown.floorCharges!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as CourierBooking).pricingBreakdown.distanceCharge && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Distance Charge</span>
													<span className="font-medium">£{(selectedBooking as CourierBooking).pricingBreakdown.distanceCharge!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as CourierBooking).pricingBreakdown.parkingCharge && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Parking Charge</span>
													<span className="font-medium">£{(selectedBooking as CourierBooking).pricingBreakdown.parkingCharge!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as CourierBooking).pricingBreakdown.additionalHelpCharge && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Additional Help</span>
													<span className="font-medium">£{(selectedBooking as CourierBooking).pricingBreakdown.additionalHelpCharge!.toFixed(2)}</span>
												</div>
											)}
										</>
									) : (
										<>
											{(selectedBooking as RemovalBooking).pricingBreakdown.baseRate && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Base Rate</span>
													<span className="font-medium">£{(selectedBooking as RemovalBooking).pricingBreakdown.baseRate!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as RemovalBooking).pricingBreakdown.exactTimeCharge && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Exact Time Charge</span>
													<span className="font-medium">£{(selectedBooking as RemovalBooking).pricingBreakdown.exactTimeCharge!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as RemovalBooking).pricingBreakdown.bookingDateSurcharge && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Date Surcharge</span>
													<span className="font-medium">£{(selectedBooking as RemovalBooking).pricingBreakdown.bookingDateSurcharge!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as RemovalBooking).pricingBreakdown.floorCharges && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Floor Charges</span>
													<span className="font-medium">£{(selectedBooking as RemovalBooking).pricingBreakdown.floorCharges!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as RemovalBooking).pricingBreakdown.parkingCharge && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Parking Charge</span>
													<span className="font-medium">£{(selectedBooking as RemovalBooking).pricingBreakdown.parkingCharge!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as RemovalBooking).pricingBreakdown.distanceCharge && (
												<div className="flex justify-between text-sm">
													<span className="!text-gray-900">Distance Charge</span>
													<span className="font-medium">£{(selectedBooking as RemovalBooking).pricingBreakdown.distanceCharge!.toFixed(2)}</span>
												</div>
											)}
											{(selectedBooking as RemovalBooking).vatAmount && (
												<>
													<div className="border-t border-gray-300 my-2"></div>
													<div className="flex justify-between text-sm">
														<span className="!text-gray-900">Subtotal (Ex VAT)</span>
														<span className="font-medium">£{(selectedBooking as RemovalBooking).subtotalExVat.toFixed(2)}</span>
													</div>
													<div className="flex justify-between text-sm">
														<span className="!text-gray-900">VAT (20%)</span>
														<span className="font-medium">£{(selectedBooking as RemovalBooking).vatAmount!.toFixed(2)}</span>
													</div>
												</>
											)}
										</>
									)}
									<div className="border-t-2 border-gray-400 mt-2 pt-2">
										<div className="flex justify-between">
											<span className="font-semibold !text-gray-900">Total Amount</span>
											<span className="font-bold text-lg !text-gray-900">£{selectedBooking.totalAmount.toFixed(2)}</span>
										</div>
									</div>
								</div>
							</div>

							{/* Metadata */}
							<div className="border-t pt-4">
								<div className="grid grid-cols-2 gap-4 text-sm !text-gray-900">
									<div>
										<p className="font-medium !text-gray-900">Booking ID</p>
										<p className="font-mono text-xs !text-gray-900">{selectedBooking._id}</p>
									</div>
									<div>
										<p className="font-medium !text-gray-900">Created</p>
										<p className="!text-gray-900">{formatDateTime(selectedBooking.createdAt.toString())}</p>
									</div>
								</div>
							</div>

							{/* Delete Booking */}
							<div className="border-t pt-4">
								<button onClick={() => deleteBooking(selectedBooking._id)} className=" px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium flex items-center justify-center gap-2">
									<span>🗑️</span>
									<span>Delete Booking</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
