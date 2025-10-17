"use client";
import MainBtn from "@/components/shared/button/main-btn";
import ServiceCard from "@/components/shared/card/service2-card";

import SectionTitle from "@/components/shared/section/section-title";
import { Service2CardData } from "@/data/service2-card-seeds";
import React from "react";

import "swiper/css";
import "swiper/css/pagination";
// Service Cards In /home page
interface Service2Props {
	contentWidth?: string;
}
function Service2({ contentWidth }: Service2Props) {
	return (
		<div className="service-area service-2 gray-bg section-padding pt-200">
			<div className="container">
				<div className="row">
					<div className="col-12 col-lg-5">
						<SectionTitle subTitle="Professional & Reliable Service Solutions!" title="Explore Our Services" />
					</div>
					<div className="col-lg-6 offset-lg-1">
						<div className="feature-right-content">
							<p>We offer a comprehensive range of professional services designed to meet all your needs. From home removals and courier services to specialised deliveries, our experienced team ensures quality and reliability in every project.</p>
							<p>Browse through our service options below and easily book the service that fits your requirements. Get instant quotes and schedule your service with just a few clicks.</p>
							<div className="service-cta">
								<h6 style={{ color: "#0984e3", fontWeight: "600", marginTop: "20px" }}>👇 Select and book your service below</h6>
							</div>
						</div>
					</div>
				</div>
				<div className="service-item-wrap-2">
					<div className="row">
						{Service2CardData &&
							Service2CardData.map((item, i) => (
								<div className="w-full col-xl-6 col-lg-6 col-md-6 col-12 mb-100 z-10 d-flex" key={i}>
									<ServiceCard service2CardData={item} contentWidth={contentWidth} />
								</div>
							))}
					</div>
				</div>
			</div>
		</div>
	);
}

export default Service2;
