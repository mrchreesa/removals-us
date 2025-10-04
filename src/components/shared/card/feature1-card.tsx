import { IFeature1CardData } from "@/data/feature1-card-seeds";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface Feature1CardProps {
  feature1CardData: IFeature1CardData;
}
function Feature1Card({ feature1CardData }: Feature1CardProps) {
  return (
    <div className="feature-single       animated">
      <div className="feature-icon">
        <Image
          src={feature1CardData.src}
          alt={feature1CardData.alt}
          height={64}
          width={64}
        />
      </div>
      <div className="feature-title">
        <h5>{feature1CardData.title}</h5>
      </div>
      <div className="feature-desc">
        <p>{feature1CardData.desc}</p>
      </div>
      <Link href={feature1CardData.href}>{feature1CardData.icon}</Link>
    </div>
  );
}

export default Feature1Card;
