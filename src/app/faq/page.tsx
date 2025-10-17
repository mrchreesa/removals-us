import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import Faq from "@/components/sections/faq/faq";
import React from "react";

function FaqPage({}) {
	return (
		<div>
			<Breadcrumb bgClass="faq-bg" title="FAQ" desc="Frequently asked questions about our services. If you have any questions, please contact us." href="/services" btnText="Our Services" />
			<Faq />
		</div>
	);
}

export default FaqPage;
