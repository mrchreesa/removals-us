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
		price: 80,
		freightType: "Per Hour (ex VAT)",
		features: ["Van and professional movers", "Flexible hourly service", "Minimum 2 hours booking", "Full transit insurance", "Equipment & packing materials", "Lift & parking options", "Same-day booking available"],
		href: "/home-removals",
	},

	{
		title: "Courier Service",
		price: 49,
		freightType: "From £49 + VAT",
		features: ["Same-day delivery available", "Standard & Express options", "Real-time tracking", "Secure item handling", "Proof of delivery", "Full insurance coverage", "Competitive pricing"],
		href: "/courier-services",
	},
];

export default PricingCardData;
