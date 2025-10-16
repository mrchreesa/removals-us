import BreadcrumbServices from "@/components/sections/breadcrumb/breadcrumbServices";
import Expertise3 from "@/components/sections/expertise/expertise3";
import PricingCards from "@/components/sections/pricing/pricing-cards";
import ServiceCards from "@/components/sections/service/service-cards";
import Testimonial3 from "@/components/sections/testimonial/testimonial3";
import CourierServiceForm from "@/components/shared/form/courier-service-form";
import React from "react";

function ServicePage({}) {
	return (
		<div>
			<BreadcrumbServices bgClass="service-bg" title="Book Your Courier Service" desc="Choose between per-item pricing or hourly rates for your courier needs. Get started by selecting your items and delivery details below." href="/pricing" btnText="Our Plan" />
			<ServiceCards />
			<Testimonial3 />
			<PricingCards />
		</div>
	);
}

export default ServicePage;
