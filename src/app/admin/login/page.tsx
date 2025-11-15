"use client";

import { useState, useEffect } from "react";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
	const [usernameOrEmail, setUsernameOrEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const { login, isAuthenticated } = useAdminAuth();
	const router = useRouter();
	const searchParams = useSearchParams();
	const redirect = searchParams.get("redirect") || "/admin";

	useEffect(() => {
		// If already authenticated, redirect to admin
		if (isAuthenticated) {
			router.push(redirect);
		}
	}, [isAuthenticated, router, redirect]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);

		try {
			await login(usernameOrEmail, password);
			router.push(redirect);
		} catch (err: any) {
			setError(err.message || "Failed to login");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
			<div className="max-w-md w-full">
				{/* Logo/Brand */}
				<div className="text-center mb-8">
					<h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Portal</h1>
					<p className="text-gray-600">Sign in to access the dashboard</p>
				</div>

				{/* Login Form */}
				<div className="bg-white rounded-lg shadow-xl p-8">
					<form onSubmit={handleSubmit} className="space-y-6">
						{/* Error Message */}
						{error && (
							<div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
								<p className="text-sm">{error}</p>
							</div>
						)}

						{/* Username/Email Input */}
						<div>
							<label htmlFor="usernameOrEmail" className="block text-sm font-medium text-gray-700 mb-2">
								Username or Email
							</label>
							<input type="text" id="usernameOrEmail" value={usernameOrEmail} onChange={(e) => setUsernameOrEmail(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" placeholder="Enter your username or email" disabled={isLoading} />
						</div>

						{/* Password Input */}
						<div>
							<label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
								Password
							</label>
							<input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" placeholder="Enter your password" disabled={isLoading} />
						</div>

						{/* Submit Button */}
						<button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition font-medium disabled:bg-gray-400 disabled:cursor-not-allowed">
							{isLoading ? (
								<span className="flex items-center justify-center">
									<svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
										<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
										<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
									</svg>
									Signing in...
								</span>
							) : (
								"Sign In"
							)}
						</button>
					</form>

					{/* First Time Setup Link */}
					<div className="mt-6 text-center">
						<p className="text-sm text-gray-600">
							First time setup?{" "}
							<Link href="/admin/setup" className="text-blue-600 hover:text-blue-800 font-medium">
								Initialize Super Admin
							</Link>
						</p>
					</div>
				</div>

				{/* Back to Site Link */}
				<div className="text-center mt-6">
					<Link href="/" className="text-gray-600 hover:text-gray-900 text-sm">
						← Back to Website
					</Link>
				</div>
			</div>
		</div>
	);
}
