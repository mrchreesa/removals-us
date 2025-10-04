export interface IService1CardData {
	src: string;
	alt: string;
	icon: React.ReactNode;
	title: string;
	desc: string;
	href: string;
}
export const Service1CardData: IService1CardData[] = [
	{
		src: "/img/service/service-1.jpg",
		alt: "Home Removals Service",
		icon: <i className="flaticon-delivery-man"></i>,
		title: "Home Removals",
		desc: "Flexible hourly removal services with professional teams. Perfect for house moves, apartment relocations, and office moves with transparent pricing.",
		href: "/home-removals",
	},
	{
		src: "/img/service/service-2.jpg",
		alt: "Courier Services",
		icon: <i className="flaticon-truck-1"></i>,
		title: "Courier Services",
		desc: "Per-item delivery for parcels, documents, and larger items. Fast, secure, and trackable with flexible delivery options.",
		href: "/courier-services",
	},
];
