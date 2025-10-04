"use client";
import Image from "next/image";
import Link from "next/link";

interface props {
	src?: string;
}
export default function HeaderLogo({ src = "/img/logo.png" }: props) {
	return (
		<div className="logo">
			<Link className="navbar-brand" href="/">
				<Image src={src} alt="logo" width={50} height={50} />
				<span className="text-lg md:text-xl lg:text-2xl ml-3 font-extrabold tracking-tight text-gray-100 bg-clip-text hover:opacity-90 transition-opacity duration-200 whitespace-nowrap" style={{ fontFamily: "var(--font-urbanist)" }}>
					Fantastic Moves
				</span>
			</Link>
		</div>
	);
}
