"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import ScrollToTop from "@/components/scroll-top/scroll-top";

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const isAdminRoute = pathname?.startsWith("/admin");

	if (isAdminRoute) {
		// Don't render header/footer for admin routes
		return <>{children}</>;
	}

	// Render header/footer for all other routes
	return (
		<>
			<Header />
			{children}
			<ScrollToTop />
			<Footer />
		</>
	);
}
