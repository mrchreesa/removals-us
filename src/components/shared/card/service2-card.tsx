import { IService2CardData } from "@/data/service2-card-seeds";
import React from "react";
import MainBtn from "../button/main-btn";
import Link from "next/link";

interface Service2CardProps {
	service2CardData: IService2CardData;
}
export default function Service2Card({ service2CardData }: Service2CardProps) {
	return (
		<div className="service-single service-card-animated" style={{ backgroundImage: `url(${service2CardData?.bgImage})` }}>
			<div className="service-bg-overlay"></div>
			<div className="service-icon">{service2CardData.icon}</div>
			<div className="service-content">
				<h4>
					<Link href={service2CardData.href}>{service2CardData.title}</Link>
				</h4>
				<hr />
				<p>{service2CardData.desc}</p>
				<MainBtn href={service2CardData.href} text="Book Now" className="primary" />
			</div>
		</div>
	);
}
