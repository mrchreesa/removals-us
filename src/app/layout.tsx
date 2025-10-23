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
	title: "Fantastic Moves | Courier & Delivery Service",
	description: "Fantastic Moves is a leading courier and delivery service provider in the UK. We offer a wide range of services to meet your needs.",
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
