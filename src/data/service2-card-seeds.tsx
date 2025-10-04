export interface IService2CardData {
	icon: React.ReactNode;
	title: string;
	desc: string;
	href: string;
	bgImage: string;
}
export const Service2CardData: IService2CardData[] = [
	{
		icon: <i className="flaticon-truck-1"></i>,

		title: "Home Removals (Hourly)",
		desc: "Pay only for the time you need with a friendly, fully insured team. Flexible scheduling, fast loading, and no hidden fees—just a smooth, stress‑free move.",
		href: "/home-removals",
		bgImage: "/img/home-removal.png",
	},
	{
		icon: <i className="flaticon-delivery-man"></i>,

		title: "Courier Services (Per-Item)",
		desc: "From urgent documents to bulky items, get instant quotes and real‑time tracking. Safe, reliable per‑item delivery—on time, every time.",
		href: "/courier-services",
		bgImage: "/img/courier.png",
	},
];
