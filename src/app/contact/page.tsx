import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import Contact from "@/components/sections/contact/contact";
import React from "react";

function ContactPage({}) {
	return (
		<div>
			<Breadcrumb bgClass="contact-bg" title="Contact" desc="We delivery products and services to our clients. We are committed to delivering the highest quality of service to our clients." href="/services" btnText="Our Services" />
			<Contact />
		</div>
	);
}

export default ContactPage;
