import About1 from "@/components/sections/about/about1";
import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
// import Client1 from "@/components/sections/client/client1";
import Expertise3 from "@/components/sections/expertise/expertise3";
import Feature1 from "@/components/sections/feature/feature1";
import Service2 from "@/components/sections/service/service2";
import React from "react";

function AboutPage({}) {
	return (
		<div>
			<Breadcrumb bgClass="about-bg" title="About Us" desc="We provide products Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse provident explicabo atque numquam enim debitis earum minus, perferendis sed ipsum." href="/services" btnText="Our Services" />
			<About1 />
			<Expertise3 />
			<Service2 />
			<Feature1 featureVideo={false} />
			{/* <Team2 sectionClass="gray-bg" /> */}
			{/* <Client1 /> */}
		</div>
	);
}

export default AboutPage;
