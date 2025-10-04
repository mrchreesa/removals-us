import { IService3CardData } from "@/data/service3-card-seeds";
import React from "react";
import MainBtn from "../button/main-btn";
import Link from "next/link";

interface Service3CardProps {
	service3CardData: IService3CardData;
}
function Service3Card({ service3CardData }: Service3CardProps) {
	return (
		<div className="service-single mt-50">
			<div className="service-icon">{service3CardData.icon}</div>
			<div className="service-content">
				<h4>
					<Link href={service3CardData.href}>{service3CardData.title}</Link>
				</h4>
				<hr />
				<p>{service3CardData.desc}</p>
				<ul className="list-unstyled service-list">
					<li>
						{service3CardData.listIcon} {service3CardData.list1text}
					</li>
					<li>
						{service3CardData.listIcon} {service3CardData.list2text}
					</li>
					<li>
						{service3CardData.listIcon} {service3CardData.list3text}
					</li>
				</ul>
				<MainBtn href="/standard_courier" text="Find out more" className="primary" />
			</div>
		</div>
	);
}

export default Service3Card;
