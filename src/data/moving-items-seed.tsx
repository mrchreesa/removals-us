import { MdWeekend, MdKitchen, MdSingleBed, MdInventory2, MdYard, MdReportProblem } from "react-icons/md";
import { ReactElement } from "react";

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
		items: ["2-Seater Sofa", "3-Seater Sofa", "Corner Sofa", "Armchair", "Recliner", "Coffee Table", "TV Stand", "Bookcase", "Sideboard", "Rug (Large)"],
	},
	{
		name: "Kitchen",
		icon: <img src="/img/categories/kitchen.png" alt="Kitchen" className="rounded-xl" />,
		items: ["Fridge Freezer", "American Fridge Freezer", "Under-counter Fridge", "Freezer", "Dishwasher", "Washing Machine", "Tumble Dryer", "Microwave", "Oven / Cooker", "Dining Table & Chairs"],
	},
	{
		name: "Bedroom",
		icon: <img src="/img/categories/bedroom.png" alt="Bedroom" className="rounded-xl" />,
		items: ["Single Bed", "Double Bed", "King Size Bed", "Super King Bed", "Mattress Only", "Wardrobe (Single)", "Wardrobe (Double)", "Chest of Drawers", "Bedside Table", "Dressing Table"],
	},
	{
		name: "Boxes",
		icon: <img src="/img/categories/boxes.png" alt="Boxes" className="rounded-xl" />,
		items: ["Small Box", "Medium Box", "Large Box", "Extra Large Box", "Wardrobe Box", "Plastic Crate"],
	},
	{
		name: "Garden",
		icon: <img src="/img/categories/garden.png" alt="Garden" className="rounded-xl" />,
		items: ["Garden Table", "Garden Chairs (x2)", "Garden Bench", "BBQ", "Lawn Mower", "Bicycle", "Outdoor Storage Box", "Plant Pot (Large)"],
	},
	{
		name: "Other",
		icon: <img src="/img/categories/others.png" alt="Other" className="rounded-xl" />,
		items: ["Upright Piano", "Grand Piano", "Pool Table", "Safe (Heavy)", "Fish Tank (Large)", "Large Glass Panel / Mirror", "Artwork / Fragile Item"],
	},
];

export const FloorOptions = ["Ground floor", "1st floor", "2nd floor", "3rd floor", "4th floor", "5th floor & above"];
