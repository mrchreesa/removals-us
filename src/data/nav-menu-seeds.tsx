export interface NavMenuItem {
	text: string;
	href: string;
	icon?: string;
	subMenu?: { text: string; href: string }[];
}

type NavMenu = NavMenuItem[];

export const navMenuData: NavMenu = [
	{
		text: "Home",
		href: "/",
		icon: "las la-plus",
	},
	{
		text: "Services",
		href: "/services",
		icon: "las la-plus",
	},
	{
		text: "About Us",
		href: "/about",
	},
	{
		text: "Pricing",
		href: "/pricing",
	},
	{
		text: "FAQ",
		href: "/faq",
	},
	{
		text: "Contact",
		href: "/contact",
	},
];
