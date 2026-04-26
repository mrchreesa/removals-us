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

		title: "Residential moving (hourly)",
		desc: "• Pay only for the time you need: Flexible, affordable hourly rates.\n• A team you can trust: Friendly, professional, and fully insured.\n• Fast and efficient: We work quickly to save you time and money.\n• No hidden fees: Upfront, transparent pricing for a low-stress move.",
		href: "/home-removals",
		bgImage: "/img/home-removal.png",
	},
	{
		icon: <i className="flaticon-delivery-man"></i>,

		title: "Courier (per item)",
		desc: "• Any size shipment: From urgent documents to bulky items.\n• Total convenience: Get instant estimates and real-time tracking.\n• Safe and reliable: Secure, per-item delivery you can count on.\n• On schedule: Punctual pickup and drop-off, every time.",
		href: "/courier-services",
		bgImage: "/img/courier.png",
	},
];
