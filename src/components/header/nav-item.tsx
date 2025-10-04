"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Simple Chevron Down Icon Component
const ChevronDownIcon = ({ className }: { className?: string }) => (
	<svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
		<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
	</svg>
);

interface NavItemProps {
	item: {
		text: string;
		href: string;
		icon?: string;
		subMenu?: { text: string; href: string }[];
	};
	itemIndex: number;
	setActiveItem: React.Dispatch<React.SetStateAction<number | null>>;
	activeItem: number | null;
	isMobile: boolean;
	onItemClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ item, itemIndex, setActiveItem, activeItem, isMobile, onItemClick }) => {
	const pathname = usePathname();
	const hasSubMenu = item.subMenu && item.subMenu.length > 0;
	const isActive = pathname === item.href;
	const isSubmenuOpen = activeItem === itemIndex;

	const handleToggleSubmenu = (e: React.MouseEvent) => {
		if (hasSubMenu) {
			e.preventDefault();
			setActiveItem(isSubmenuOpen ? null : itemIndex);
		} else if (onItemClick) {
			onItemClick();
		}
	};

	// Desktop Menu Item
	if (!isMobile) {
		return (
			<li className="relative group nav-item">
				{hasSubMenu ? (
					<>
						<button className={`flex items-center gap-1 py-8 px-0 text-base font-medium transition-colors duration-300 cursor-pointer ${isActive ? "!text-[#0984e3]" : "!text-gray-100 hover:!text-[#0984e3]"}`} onClick={handleToggleSubmenu} onMouseEnter={() => setActiveItem(itemIndex)}>
							{item.text}
							<ChevronDownIcon className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
						</button>
						{/* Desktop Dropdown */}
						<ul className={`absolute left-0 top-full w-48 bg-white shadow-lg border-t-4 border-[#0984e3] rounded-b-md transition-all duration-300 ${isSubmenuOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2 pointer-events-none"}`} onMouseLeave={() => setActiveItem(null)}>
							{item.subMenu?.map((subItem, subIndex) => (
								<li key={subIndex} className="border-b border-gray-100 last:border-b-0">
									<Link href={subItem.href} className="block px-4 py-3 text-[15px] text-[#253745] hover:bg-[#0984e3] hover:text-white transition-colors duration-300" onClick={() => setActiveItem(null)}>
										{subItem.text}
									</Link>
								</li>
							))}
						</ul>
					</>
				) : (
					<Link href={item.href} className={`block py-8 px-0 text-base font-medium transition-colors duration-300 ${isActive ? "!text-[#0984e3]" : "!text-gray-100 hover:!text-[#0984e3]"}`}>
						{item.text}
					</Link>
				)}
			</li>
		);
	}

	// Mobile Menu Item
	return (
		<li className="nav-item">
			{hasSubMenu ? (
				<div className="space-y-1">
					<button className={`w-full flex items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${isActive ? "text-[#0984e3] bg-[#eaf5ff]" : "text-[#253745] hover:bg-gray-50 active:bg-gray-100"}`} onClick={handleToggleSubmenu}>
						<span>{item.text}</span>
						<ChevronDownIcon className={`w-5 h-5 transition-transform duration-200 ${isSubmenuOpen ? "rotate-180" : ""}`} />
					</button>
					{/* Mobile Submenu */}
					<div className={`overflow-hidden transition-all duration-300 ease-in-out ${isSubmenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
						<ul className="ml-4 mt-1 space-y-1 border-l-2 border-[#0984e3]/20 pl-4">
							{item.subMenu?.map((subItem, subIndex) => (
								<li key={subIndex}>
									<Link href={subItem.href} className="block px-3 py-2 text-sm text-[#253745] hover:text-[#0984e3] hover:bg-[#eaf5ff] rounded-md transition-all duration-200" onClick={onItemClick}>
										{subItem.text}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>
			) : (
				<Link href={item.href} className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${isActive ? "text-[#0984e3] bg-[#eaf5ff]" : "text-[#253745] hover:bg-gray-50 active:bg-gray-100"}`} onClick={onItemClick}>
					{item.text}
				</Link>
			)}
		</li>
	);
};

export default NavItem;
