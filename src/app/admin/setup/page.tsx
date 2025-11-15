"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminSetupPage() {
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [success, setSuccess] = useState(false);
	const router = useRouter();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");

		// Validation
		if (password !== confirmPassword) {
			setError("Passwords do not match");
			return;
		}

		if (password.length < 8) {
			setError("Password must be at least 8 characters long");
			return;
		}

		setIsLoading(true);

		try {
			const response = await fetch("/api/admin/initialize", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ username, email, password }),
			});

			const result = await response.json();

			if (!result.success) {
				throw new Error(result.error || "Failed to initialize super admin");
			}

			setSuccess(true);
			setTimeout(() => {
				router.push("/admin/login");
			}, 3000);
		} catch (err: any) {
			setError(err.message || "Failed to initialize super admin");
		} finally {
			setIsLoading(false);
		}
	};

	if (success) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center px-4">
				<div className="max-w-md w-full">
					<div className="bg-white rounded-lg shadow-xl p-8 text-center">
						<div className="text-green-600 text-6xl mb-4">✓</div>
						<h2 className="text-2xl font-bold text-gray-900 mb-2">Setup Complete!</h2>
						<p className="text-gray-600 mb-4">Your super admin account has been created successfully.</p>
						<p className="text-sm text-gray-500">Redirecting to login page...</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center px-4">
			<div className="max-w-md w-full">
				{/* Logo/Brand */}
				<div className="text-center mb-8">
					<h1 className="text-4xl font-bold text-gray-900 mb-2">First Time Setup</h1>
					<p className="text-gray-600">Create your super admin account</p>
				</div>

				{/* Setup Form */}
				<div className="bg-white rounded-lg shadow-xl p-8">
					<div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded mb-6">
						<p className="text-sm font-medium">⚠️ This page is only for first-time setup.</p>
						<p className="text-xs mt-1">If admins already exist, this will not work.</p>
					</div>

					<form onSubmit={handleSubmit} className="space-y-5">
						{/* Error Message */}
						{error && (
							<div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
								<p className="text-sm">{error}</p>
							</div>
						)}

						{/* Username Input */}
						<div>
							<label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
								Username
							</label>
							<input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition" placeholder="Choose a username" disabled={isLoading} />
						</div>

						{/* Email Input */}
						<div>
							<label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
								Email
							</label>
							<input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition" placeholder="your@email.com" disabled={isLoading} />
						</div>

						{/* Password Input */}
						<div>
							<label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
								Password
							</label>
							<input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition" placeholder="At least 8 characters" disabled={isLoading} />
						</div>

						{/* Confirm Password Input */}
						<div>
							<label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
								Confirm Password
							</label>
							<input type="password" id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required minLength={8} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition" placeholder="Repeat your password" disabled={isLoading} />
						</div>

						{/* Submit Button */}
						<button type="submit" disabled={isLoading} className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 focus:ring-4 focus:ring-purple-300 transition font-medium disabled:bg-gray-400 disabled:cursor-not-allowed">
							{isLoading ? (
								<span className="flex items-center justify-center">
									<svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
										<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
										<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
									</svg>
									Creating Account...
								</span>
							) : (
								"Create Super Admin"
							)}
						</button>
					</form>

					{/* Already Have Account Link */}
					<div className="mt-6 text-center">
						<p className="text-sm text-gray-600">
							Already have an account?{" "}
							<Link href="/admin/login" className="text-purple-600 hover:text-purple-800 font-medium">
								Sign In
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
