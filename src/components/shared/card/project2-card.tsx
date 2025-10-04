import { IProject2CardData } from "@/data/project2-card-seeds";
import Image from "next/image";
import Link from "next/link";
import React from "react";
interface Project2CardProps {
	project2CardData: IProject2CardData;
}
function Project2Card({ project2CardData }: Project2CardProps) {
	return (
		<div className="project-single">
			<div className="project-img">
				<Image
					src={project2CardData.src}
					alt={project2CardData.alt}
					height={425}
					width={568}
					style={{
						width: "100%",
						height: "auto",
					}}
				/>
			</div>
			<div className="project-content-2">
				<h4 className="project-title">{/* <Link href={project2CardData.href}>{project2CardData.title}</Link> */}</h4>
				<div className="project-category">{project2CardData.subTitle}</div>
			</div>
		</div>
	);
}

export default Project2Card;
