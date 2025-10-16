import { ITestimonial1CardData } from "@/data/testimonial1-card-seeds";
import React from "react";

interface Testimonial1CardProps {
	testimonial1CardData: ITestimonial1CardData;
}
function Testimonial3Card({ testimonial1CardData }: Testimonial1CardProps) {
	return (
		<div className="testimonial-inner">
			<div className="testimonial-img">
				{testimonial1CardData.initials ? (
					<div className="testimonial-avatar" style={{ backgroundColor: testimonial1CardData.bgColor }}>
						{testimonial1CardData.initials}
					</div>
				) : (
					<div className="testimonial-avatar" style={{ backgroundColor: "#0984e3" }}>
						?
					</div>
				)}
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
