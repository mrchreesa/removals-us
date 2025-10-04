import { IProject1CardData } from "@/data/project1-card-seeds";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface Project1CardProps {
  project1CardData: IProject1CardData;
}
function Project1Card({ project1CardData }: Project1CardProps) {
  return (
    <div>
      <Link href={project1CardData.href} className="single-project-wrapper">
        <div className="project-bg">
          <Image
            src={project1CardData.src}
            alt={project1CardData.alt}
            height={378}
            width={568}
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </div>
        <div className="project-details">
          <h5>{project1CardData.title}</h5>
          <span>{project1CardData.subTitle}</span>
        </div>
      </Link>
    </div>
  );
}

export default Project1Card;
