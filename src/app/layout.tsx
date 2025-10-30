import type { Metadata } from "next";
import { Roboto, Urbanist } from "next/font/google";
import Footer from "@/components/footer/footer";
import Header from "@/components/header/header";
import ScrollToTop from "@/components/scroll-top/scroll-top";
import { LocationProvider } from "@/contexts/LocationContext";

import "./assets/css/bootstrap.min.css";
import "./assets/css/line-awesome.min.css";
import "./assets/css/animate.css";
import "./assets/css/flaticon.css";
import "./globals.css";
import "./assets/css/courier-service-form.css";
import "./assets/css/responsive.css";

const urbanist = Urbanist({
	weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
	subsets: ["latin"],
	variable: "--font-urbanist",
});

const roboto = Roboto({
	weight: ["100", "300", "400", "500", "700", "900"],
	style: ["normal", "italic"],
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	title: "Fantastic Moves | Removals & Courier Service",
	description: "Fast, reliable removals and courier service across the UK at the best prices. Home, office, and same-day deliveries with expert care. Book online in minutes!",
	keywords: ["Removals", "Courier Service", "UK", "Best Prices", "London", "House Moves", "Office Moves", "Man With A Van", "Fast Delivery", "Insured Courier", "Expert Team", "24/7 Service", "Same Day Delivery", "Packing Service"],
	authors: [{ name: "Fantastic Moves", url: "https://fantasticmoves.co.uk" }],
	openGraph: {
		title: "Fantastic Moves | Removals & Courier Service",
		description: "Fast, reliable removals and courier services UK-wide. Best prices for house, office, and urgent deliveries. 24/7 service, expert team, fully insured.",
		url: "https://fantasticmoves.co.uk",
		siteName: "Fantastic Moves",
		images: [
			{
				url: "/img/logo.png", // If you have a dedicated SEO/header image, use that path instead
				width: 600,
				height: 600,
				alt: "Fantastic Moves logo and removals courier visual",
			},
		],
		locale: "en_GB",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		site: "@fantasticmoves", // update with your real handle if available
		title: "Fantastic Moves | Removals & Courier Service",
		description: "Get the best UK removals & courier service. Fast, reliable, expertly managed. Book online with Fantastic Moves!",
		images: [
			"/img/logo.png", // Update if you have a better default social/banner image
		],
	},
	icons: {
		icon: "/img/breadcrumb/about.png",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${roboto.className} ${urbanist.className}`}>
				<LocationProvider>
					<Header />
					{children}
					<ScrollToTop />
					<Footer />
				</LocationProvider>
			</body>
		</html>
	);
}
