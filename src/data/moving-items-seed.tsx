import { MdWeekend, MdKitchen, MdSingleBed, MdInventory2, MdYard, MdReportProblem } from "react-icons/md";
import { ReactElement } from "react";
import itemsData from "../../public/items.json";

interface IRawItem {
	Category: string;
	Item: string;
	["Price (ex VAT)"]: number;
}

const itemsByCategory = (categoryName: string): string[] => {
	const normalized = categoryName.trim().toLowerCase();
	return (itemsData as IRawItem[]).filter((entry) => entry.Category.trim().toLowerCase() === normalized).map((entry) => entry.Item);
};

export interface IMovingItem {
	id: string;
	name: string;
	icon: ReactElement;
	category: string;
}

export interface IMovingCategory {
	name: string;
	icon: ReactElement;
	items?: string[];
}

export const MovingCategoriesData: IMovingCategory[] = [
	{
		name: "Living room",
		icon: <img src="/img/categories/livingroom.png" alt="Living room" className="rounded-xl" />,
		items: itemsByCategory("Living room"),
	},
	{
		name: "Kitchen",
		icon: <img src="/img/categories/kitchen.png" alt="Kitchen" className="rounded-xl" />,
		items: itemsByCategory("Kitchen"),
	},
	{
		name: "Bedroom",
		icon: <img src="/img/categories/bedroom.png" alt="Bedroom" className="rounded-xl" />,
		items: itemsByCategory("Bedroom"),
	},
	{
		name: "Bathroom",
		icon: <img src="/img/categories/bathroom.png" alt="Bathroom" className="rounded-xl" />,
		items: itemsByCategory("Bathroom"),
	},
	{
		name: "Boxes",
		icon: <img src="/img/categories/boxes.png" alt="Boxes" className="rounded-xl" />,
		items: itemsByCategory("Boxes"),
	},
	{
		name: "Garden",
		icon: <img src="/img/categories/garden.png" alt="Garden" className="rounded-xl" />,
		items: itemsByCategory("Garden"),
	},
	{
		name: "Car Parts",
		icon: <img src="/img/categories/car-parts.png" alt="Car Parts" className="rounded-xl" />,
		items: itemsByCategory("Car Parts"),
	},
	{
		name: "Other",
		icon: <img src="/img/categories/others.png" alt="Other" className="rounded-xl" />,
		items: itemsByCategory("Other"),
	},
];
export const FloorOptions = ["Ground", "1st floor", "2nd floor", "3rd floor", "4th floor", "5th floor"];
