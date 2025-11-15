import { ITestimonial1CardData } from "@/data/testimonial1-card-seeds";
import Image from "next/image";
import React from "react";

interface Testimonial1CardProps {
	testimonial1CardData: ITestimonial1CardData;
}

const StarRating = ({ rating }: { rating: number }) => {
	return (
		<div className="flex gap-1">
			{[1, 2, 3, 4, 5].map((star) => (
				<svg key={star} className={`w-4 h-4 ${star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
					<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
				</svg>
			))}
		</div>
	);
};

const GoogleIcon = () => {
	return (
		<svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
			<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
			<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
			<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
			<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
		</svg>
	);
};

function Testimonial1Card({ testimonial1CardData }: Testimonial1CardProps) {
	const rating = testimonial1CardData.rating || 5;
	const date = testimonial1CardData.date || "Recently";

	return (
		<div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
			<div className="flex items-start gap-4 mb-4">
				{testimonial1CardData.initials ? (
					<div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg flex-shrink-0" style={{ backgroundColor: testimonial1CardData.bgColor }}>
						{testimonial1CardData.initials}
					</div>
				) : (
					<div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
						<Image src={testimonial1CardData.src} alt={testimonial1CardData.alt} width={48} height={48} className="w-full h-full object-cover" />
					</div>
				)}
				<div className="flex-1 min-w-0">
					<div className="flex items-center justify-between mb-1">
						<h6 className="font-semibold text-gray-900 text-base">{testimonial1CardData.name}</h6>
						<GoogleIcon />
					</div>
					<div className="flex items-center gap-2 mb-1">
						<StarRating rating={rating} />
					</div>
					<p className="text-sm text-gray-500">{date}</p>
				</div>
			</div>
			<div className="text-gray-700 text-sm leading-relaxed">
				<p>{testimonial1CardData.comment}</p>
			</div>
			<div className="mt-3 pt-3 border-t border-gray-100">
				<p className="text-xs text-gray-500 italic">Posted on Google</p>
			</div>
		</div>
	);
}

export default Testimonial1Card;
