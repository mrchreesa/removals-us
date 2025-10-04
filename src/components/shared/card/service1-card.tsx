import { IService1CardData } from "@/data/service1-card-seeds";
import React from "react";
import MainBtn from "../button/main-btn";
import Image from "next/image";
import Link from "next/link";
interface Service1CardProps {
  service1CardData: IService1CardData;
}
function Service1Card({ service1CardData }: Service1CardProps) {
  return (
    <div className="service-single       animated">
      <div className="service-img-wrap">
        <div className="service-thumb">
          <Image
            src={service1CardData.src}
            alt={service1CardData.alt}
            width={372}
            height={279}
            style={{
              width: "100%",
              height: "auto"
            }}
          />
        </div>
        <div className="services_icon">{service1CardData.icon}</div>
      </div>

      <div className="service-content">
        <h4>
          <Link href={service1CardData.href}>{service1CardData.title}</Link>
        </h4>
        <p>{service1CardData.desc}</p>
        <MainBtn
          href="/standard_courier"
          text="Read More"
          className="primary"
        />
      </div>
    </div>
  );
}

export default Service1Card;
