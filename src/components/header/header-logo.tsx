"use client";
import Image from "next/image";
import Link from "next/link";

interface props {
	src?: string;
}
export default function HeaderLogo({ src = "/img/logo.png" }: props) {
	return (
		<div className="logo">
			<Link className="navbar-brand !flex !items-center" href="/">
				<Image src={src} alt="logo" width={70} height={70} className="w-[50px] h-[50px] sm:w-[70px] sm:h-[70px]" />
				<span className="text-sm sm:text-lg md:text-xl lg:text-2xl ml-1 sm:ml-4 font-extrabold tracking-tight text-gray-100 bg-clip-text hover:opacity-90 transition-opacity duration-200 leading-tight sm:whitespace-nowrap" style={{ fontFamily: "var(--font-urbanist)" }}>
					Fantastic
					<br className="sm:hidden" /> Moves
				</span>
			</Link>
		</div>
	);
}
