"use client";
import Service1Card from "@/components/shared/card/service1-card";
import SectionTitle from "@/components/shared/section/section-title";
import { Service1CardData } from "@/data/service1-card-seeds";
import React from "react";

import "swiper/css";
import "swiper/css/pagination";

function Service1({}) {
	return (
		<div className="service-area gray-bg service-3 section-padding pt-100 ">
			<div className="container">
				<div className="row justify-content-center text-center">
					<div className="col-xl-8 col-lg-8">
						<SectionTitle subTitle="Popular Service With Quick Response!" title="A Leading corporation of Courier Deliveries & Suppliers." />
					</div>
				</div>
				<div className="service-item-wrap mt-30">{Service1CardData && Service1CardData.map((item, i) => <Service1Card key={i} service1CardData={item} />)}</div>
			</div>
		</div>
	);
}

export default Service1;
