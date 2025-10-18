import MainBtn from "@/components/shared/button/main-btn";
import Link from "next/link";
import React from "react";
interface BreadcrumbProps {
	title: string;
	desc: string;
	href: string;
	btnText: string;
	bgClass: string;
}
function BreadcrumbServices({ title, desc, href, btnText, bgClass }: BreadcrumbProps) {
	return (
		<div>
			<div className={`breadcrumb-area ${bgClass} !h-[45vh] md:!h-[35vh] !bg-center`}>
				<div className="overlay"></div>

				<div className="w-full flex justify-center items-end h-full">
					<div className="breadcrumb-title text-center">
						<h1>{title}</h1>
						<p>{desc}</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export default BreadcrumbServices;
