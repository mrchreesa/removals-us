import type { Metadata } from "next";
import { LocationProvider } from "@/contexts/LocationContext";
import ConditionalLayout from "@/components/shared/conditional-layout";

import "@fontsource-variable/roboto/wght.css";
import "@fontsource-variable/roboto/wght-italic.css";
import "@fontsource-variable/urbanist/wght.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/line-awesome.min.css";
import "./assets/css/animate.css";
import "./assets/css/flaticon.css";
import "./globals.css";
import "./assets/css/courier-service-form.css";
import "./assets/css/responsive.css";

function getMetadataBase() {
	try {
		return new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://fantasticmoves.co.uk");
	} catch {
		return new URL("https://fantasticmoves.co.uk");
	}
}

export const metadata: Metadata = {
	metadataBase: getMetadataBase(),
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
		images: ["/img/logo.png"],
	},
	icons: {
		icon: "/img/favicon.png",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>
				<LocationProvider>
					<ConditionalLayout>{children}</ConditionalLayout>
				</LocationProvider>
			</body>
		</html>
	);
}
