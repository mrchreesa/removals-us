"use client";

import { usePathname } from "next/navigation";
import Header2 from "./header2";

export default function Header() {
	const pathname = usePathname();
	return (
		<>
			<Header2 />
		</>
	);
}
