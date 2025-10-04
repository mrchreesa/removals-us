"use client";

import React, { useState, useEffect, useRef } from "react";
import NavItem from "./nav-item";
import { usePathname } from "next/navigation";

interface NavMenuProps {
	navMenuData: {
		text: string;
		href: string;
		icon?: string;
		subMenu?: { text: string; href: string }[];
	}[];
}

const NavMenu: React.FC<NavMenuProps> = ({ navMenuData }) => {
	const [activeItem, setActiveItem] = useState<null | number>(null);
	const [showMobileMenu, setShowMobileMenu] = useState(false);
	const menuRef = useRef<HTMLDivElement>(null);
	const pathname = usePathname();

	// Close mobile menu when route changes
	useEffect(() => {
		setShowMobileMenu(false);
		setActiveItem(null);
	}, [pathname]);

	// Close mobile menu when clicking outside
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setShowMobileMenu(false);
				setActiveItem(null);
			}
		};

		if (showMobileMenu) {
			document.addEventListener("mousedown", handleClickOutside);
		}

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [showMobileMenu]);

	// Prevent body scroll when mobile menu is open
	useEffect(() => {
		if (showMobileMenu) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "unset";
		}

		return () => {
			document.body.style.overflow = "unset";
		};
	}, [showMobileMenu]);

	const handleToggleMenu = () => {
		setShowMobileMenu(!showMobileMenu);
		if (!showMobileMenu) {
			setActiveItem(null);
		}
	};

	return (
		<div className="main-menu relative" ref={menuRef}>
			<nav className="relative">
				{/* Mobile Hamburger Button */}
				<button className={`lg:hidden flex flex-col justify-center items-center w-12 h-12 space-y-1.5 z-50 transition-all duration-300 ${showMobileMenu ? "fixed right-8 top-8" : "relative"}`} onClick={handleToggleMenu} aria-label="Toggle navigation" aria-expanded={showMobileMenu}>
					<span className={`block w-7 h-0.5 bg-current transition-all duration-300 ${showMobileMenu ? "rotate-45 translate-y-2" : ""}`} />
					<span className={`block w-7 h-0.5 bg-current transition-all duration-300 ${showMobileMenu ? "opacity-0" : ""}`} />
					<span className={`block w-7 h-0.5 bg-current transition-all duration-300 ${showMobileMenu ? "-rotate-45 -translate-y-2" : ""}`} />
				</button>

				{/* Desktop Menu */}
				<ul className="hidden lg:flex lg:items-center lg:justify-center lg:space-x-8">
					{navMenuData.map((item, index) => (
						<NavItem key={index} item={item} itemIndex={index} activeItem={activeItem} setActiveItem={setActiveItem} isMobile={false} />
					))}
				</ul>

				{/* Mobile Menu Overlay */}
				<div className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${showMobileMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} onClick={() => setShowMobileMenu(false)} />

				{/* Mobile Menu Slide-out */}
				<div className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-40 lg:hidden transform transition-transform duration-300 ease-in-out overflow-y-auto ${showMobileMenu ? "translate-x-0" : "translate-x-full"}`}>
					<div className="pt-20 px-6 pb-8">
						<ul className="flex flex-col space-y-2">
							{navMenuData.map((item, index) => (
								<NavItem
									key={index}
									item={item}
									itemIndex={index}
									activeItem={activeItem}
									setActiveItem={setActiveItem}
									isMobile={true}
									onItemClick={() => {
										if (!item.subMenu) {
											setShowMobileMenu(false);
										}
									}}
								/>
							))}
						</ul>
					</div>
				</div>
			</nav>
		</div>
	);
};

export default NavMenu;
