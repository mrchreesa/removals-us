import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import Project2 from "@/components/sections/project/project2";
import React from "react";

function ProjectPage({}) {
	return (
		<div>
			<Breadcrumb bgClass="project-bg" title="Project" desc="We delivery products Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse provident explicabo atque numquam enim debitis earum minus, perferendis sed ipsum." href="/pricing" btnText="Our Plan" />

			<Project2 paddingClass="pt-100 pb-70" />
		</div>
	);
}

export default ProjectPage;
