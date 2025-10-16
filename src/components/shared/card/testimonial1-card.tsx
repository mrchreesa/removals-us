import { ITestimonial1CardData } from "@/data/testimonial1-card-seeds";
import Image from "next/image";
import React from "react";

interface Testimonial1CardProps {
	testimonial1CardData: ITestimonial1CardData;
}
function Testimonial1Card({ testimonial1CardData }: Testimonial1CardProps) {
	return (
		<div className="testimonial-inner">
			<div className="testimonial-content">
				<p>{testimonial1CardData.comment}</p>
			</div>
			<div className="testimonial-thumb" data-hover="">
				<div className="testimonial-img">
					{testimonial1CardData.initials ? (
						<div className="testimonial-avatar" style={{ backgroundColor: testimonial1CardData.bgColor }}>
							{testimonial1CardData.initials}
						</div>
					) : (
						<Image src={testimonial1CardData.src} alt={testimonial1CardData.alt} width={57} height={57} />
					)}
				</div>
				<div className="testimonial-meta">
					<h6>{testimonial1CardData.name}</h6>
					<p>{testimonial1CardData.company}</p>
				</div>
			</div>
		</div>
	);
}

export default Testimonial1Card;
