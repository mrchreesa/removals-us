import BreadcrumbServices from "@/components/sections/breadcrumb/breadcrumbServices";
import PricingCards from "@/components/sections/pricing/pricing-cards";
import ServiceCards from "@/components/sections/service/service-cards";
import Testimonial3 from "@/components/sections/testimonial/testimonial3";
import React from "react";

function ServicePage({}) {
	return (
		<div>
			<BreadcrumbServices
				bgClass="service-bg"
				title="Moving & delivery services"
				desc="Hourly local moves and per-item courier delivery across the Chicago area—with clear estimates, real-time tracking, and a team you can trust. Pick a service below to get started."
				href="/pricing"
				btnText="View pricing"
			/>
			<ServiceCards />
			<Testimonial3 />
			<PricingCards />
		</div>
	);
}

export default ServicePage;
