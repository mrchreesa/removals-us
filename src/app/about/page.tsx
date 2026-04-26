import About1 from "@/components/sections/about/about1";
import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
// import Client1 from "@/components/sections/client/client1";
import Expertise3 from "@/components/sections/expertise/expertise3";
import Feature1 from "@/components/sections/feature/feature1";
import Service2 from "@/components/sections/service/service2";
import Testimonial3 from "@/components/sections/testimonial/testimonial3";
import React from "react";

function AboutPage({}) {
	return (
		<div>
			<Breadcrumb bgClass="service-bg" title="About Us" desc="Fantastic Moves is a leading courier and delivery service provider in the UK. We offer a wide range of services to meet your needs." href="/services" btnText="Our Services" />
			<About1 /> <Expertise3 /> <Service2 /> <Testimonial3 />
		</div>
	);
}
export default AboutPage;
