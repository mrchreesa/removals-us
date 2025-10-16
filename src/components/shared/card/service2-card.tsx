// Main Service Card
import { IService2CardData } from "@/data/service2-card-seeds";
import React from "react";
import MainBtn from "../button/main-btn";
import Link from "next/link";

interface Service2CardProps {
	service2CardData: IService2CardData;
	contentWidth?: string;
}
export default function Service2Card({ service2CardData, contentWidth }: Service2CardProps) {
	const formatDescription = (desc: string) => {
		return desc.split("\n").map((line, index) => {
			const colonIndex = line.indexOf(":");
			if (colonIndex > 0) {
				const beforeColon = line.substring(0, colonIndex);
				const afterColon = line.substring(colonIndex);
				return (
					<span key={index}>
						<strong>{beforeColon}</strong>
						{afterColon}
						{index < desc.split("\n").length - 1 && <br />}
					</span>
				);
			}
			return (
				<span key={index}>
					{line}
					{index < desc.split("\n").length - 1 && <br />}
				</span>
			);
		});
	};

	return (
		<div className="service-single service-card-animated h-full" style={{ backgroundImage: `url(${service2CardData?.bgImage})` }}>
			<div className="service-bg-overlay"></div>
			<div className="service-icon">{service2CardData.icon}</div>
			<div className="service-content" style={contentWidth ? { width: contentWidth } : {}}>
				<h4>
					<Link href={service2CardData.href}>{service2CardData.title}</Link>
				</h4>
				<hr />
				<p>{formatDescription(service2CardData.desc)}</p>
				<MainBtn href={service2CardData.href} text="Book Now" className="primary" />
			</div>
		</div>
	);
}
