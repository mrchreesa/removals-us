export interface IPricingCardData {
	title: string;
	price: number;
	freightType: string;
	features: string[];
	href: string;
}

export const PricingCardData: IPricingCardData[] = [
	{
		title: "Home Removals",
		price: 99,
		freightType: "Per hour (plus tax)",
		features: ["Truck and professional movers", "Flexible hourly service", "Minimum 2 hours booking", "Full transit insurance", "Equipment & packing materials", "Elevator & parking options", "Same-day booking available"],
		href: "/home-removals",
	},

	{
		title: "Courier Service",
		price: 59,
		freightType: "From $59 (plus tax)",
		features: ["Same-day delivery available", "Standard & express options", "Real-time tracking", "Secure item handling", "Proof of delivery", "Full insurance coverage", "Competitive pricing"],
		href: "/courier-services",
	},
];

export default PricingCardData;
