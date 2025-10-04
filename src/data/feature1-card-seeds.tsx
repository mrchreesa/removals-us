export interface IFeature1CardData {
	src: string;
	alt: string;
	icon: React.ReactNode;
	title: string;
	desc: string;
	href: string;
}
export const Feature1CardData: IFeature1CardData[] = [
	{
		src: "/img/icon/feature/1.png",
		alt: "Free Estimate",
		icon: <i className="las la-arrow-right"></i>,
		title: "Free Estimates",
		desc: "Get instant online quotes for both home removals and courier services with transparent, no-hidden-fee pricing.",
		href: "/pricing",
	},
	{
		src: "/img/icon/feature/2.png",
		alt: "Flexible Scheduling",
		icon: <i className="las la-arrow-right"></i>,
		title: "Flexible Scheduling",
		desc: "Book removal services by the hour or courier services anytime that suits your schedule, including weekends.",
		href: "/services",
	},
	{
		src: "/img/icon/feature/3.png",
		alt: "Transparent Pricing",
		icon: <i className="las la-arrow-right"></i>,
		title: "Transparent Pricing",
		desc: "Hourly rates for removals and per-item pricing for courier services. No surprises, no hidden costs.",
		href: "/pricing",
	},
	{
		src: "/img/icon/feature/4.png",
		alt: "Professional Service",
		icon: <i className="las la-arrow-right"></i>,
		title: "Professional Teams",
		desc: "Trained, insured staff handle your belongings with care. Professional equipment and vehicles for safe transport.",
		href: "/about",
	},
	{
		src: "/img/icon/feature/5.png",
		alt: "Insured Service",
		icon: <i className="las la-arrow-right"></i>,
		title: "Fully Insured",
		desc: "All moves and deliveries include insurance coverage for your peace of mind and protection.",
		href: "/services",
	},
	{
		src: "/img/icon/feature/1.png",
		alt: "Real-time Tracking",
		icon: <i className="las la-arrow-right"></i>,
		title: "Real-time Tracking",
		desc: "Track your courier deliveries in real-time and get updates on your removal service progress.",
		href: "/services",
	},
];
