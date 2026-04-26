import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import Contact from "@/components/sections/contact/contact";
import React from "react";

function ContactPage({}) {
	return (
		<div>
			<Breadcrumb
				bgClass="contact-bg"
				title="Contact"
				desc="We deliver for homes and businesses across the Chicago area and beyond. Reach out for estimates, support, or questions about our services."
				href="/services"
				btnText="Our Services"
			/>
			<Contact />
		</div>
	);
}

export default ContactPage;
