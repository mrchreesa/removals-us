import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import PricingCards from "@/components/sections/pricing/pricing-cards";
import React from "react";

function PricingPage({}) {
	return (
		<div>
			<Breadcrumb bgClass="price-bg" title="Pricing" desc="Choose between per-item pricing or hourly rates for your courier needs. Get started by selecting your items and delivery details below." href="/services" btnText="Our Services" />
			<PricingCards />
		</div>
	);
}

export default PricingPage;
