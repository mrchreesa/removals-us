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
		desc: "• Pay only for time you need: Flexible and affordable hourly rates.\n• A team you can trust: Friendly, professional, and fully insured.\n• Fast & Efficient: We work quickly to save you time and money.\n• No Hidden Fees: Transparent pricing for a stress-free experience.",
		href: "/home-removals",
		bgImage: "/img/home-removal.png",
	},
	{
		icon: <i className="flaticon-delivery-man"></i>,

		title: "Courier Services (Per-Item)",
		desc: "• Any Item, Any Size: From urgent documents to bulky items.\n• Total Convenience: Get instant quotes and real-time tracking.\n• Safe & Reliable: Secure, per-item delivery you can trust.\n• Always Punctual: On time, every time.",
		href: "/courier-services",
		bgImage: "/img/courier.png",
	},
];
