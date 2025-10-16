import About2 from "@/components/sections/about/about2";
import Feature2 from "@/components/sections/feature/feature2";
import Hero2 from "@/components/sections/hero/hero2";
import Process2 from "@/components/sections/process/process2";
import Project2 from "@/components/sections/project/project2";
import Service2 from "@/components/sections/service/service2";
import PricingCards from "@/components/sections/pricing/pricing-cards";
import React from "react";
import ServiceCards from "@/components/sections/service/service-cards";

function Home2({}) {
	return (
		<div>
			<Hero2 />
			<Feature2 />
			<Service2 contentWidth="60%" />
			<About2 />
			<Project2 />
			<Process2 />
			<PricingCards />
		</div>
	);
}

export default Home2;
