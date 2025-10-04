import { ITestimonial1CardData } from "@/data/testimonial1-card-seeds";
import Image from "next/image";
import React from "react";

interface Testimonial1CardProps {
  testimonial1CardData: ITestimonial1CardData;
}
function Testimonial3Card({ testimonial1CardData }: Testimonial1CardProps) {
  return (
    <div className="testimonial-inner">
      <div className="testimonial-img">
        <Image
          src={testimonial1CardData.src}
          alt={testimonial1CardData.alt}
          height={57}
          width={57}
        />
      </div>
      <div className="testimonial-content">
        <p>{testimonial1CardData.comment}</p>
        <div className="testimonial-meta">
          <h6>{testimonial1CardData.name}</h6>
          <span>{testimonial1CardData.company}</span>
        </div>
      </div>
    </div>
  );
}

export default Testimonial3Card;
