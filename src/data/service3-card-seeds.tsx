export interface IService3CardData {
	icon: React.ReactNode;
	title: string;
	desc: string;
	href: string;
	listIcon: React.ReactNode;
	list1text: string;
	list2text: string;
	list3text: string;
	bgImage: string;
}
export const Service3CardData: IService3CardData[] = [
	{
		icon: <i className="flaticon-delivery-man"></i>,
		title: "Home Removals (Hourly)",
		desc: "Flexible hourly removal service designed around your schedule and needs, ensuring a smooth, stress-free move without hidden costs.",
		href: "/home-removals",
		bgImage: "/img/home-removal.png",
		listIcon: <i className="las la-check"></i>,
		list1text: "Professional insured team",
		list2text: "Flexible hourly rates",
		list3text: "Packing materials available",
	},
	{
		icon: <i className="flaticon-truck-1"></i>,
		title: "Courier Services (Per-Item)",
		desc: "Reliable per-item delivery service for parcels, documents, and larger items with real-time tracking and flexible delivery options.",
		href: "/courier-services",
		bgImage: "/img/courier.png",
		listIcon: <i className="las la-check"></i>,
		list1text: "Instant online quotes",
		list2text: "Real-time tracking",
		list3text: "Insurance included",
	},
];
