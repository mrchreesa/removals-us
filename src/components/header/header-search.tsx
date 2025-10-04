"use client";

import { useState } from "react";
import SearchPopup from "./search-popup";

interface props {}
export default function HeaderSearch({}: props) {
	const [searchPopup, setSearchPopup] = useState(false);

	return (
		<>
			{searchPopup && <SearchPopup setSearchPopup={setSearchPopup} isActive={searchPopup} />}
			<div className="icon-wrapper">
				<div className="shopping-cart">
					<i className="las la-shopping-cart" />
				</div>
			</div>
		</>
	);
}
