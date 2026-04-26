import React from "react";
import PricingCardData, { IPricingCardData } from "@/data/pricing-card-seeds";
import Link from "next/link";

function PricingCards() {
	return (
		<div className="pricing-area sky-bg section-padding">
			<div className="container">
				<div className="row no-gutters">
					{PricingCardData.map((item: IPricingCardData, i) => (
						<div className="col-xl-6 col-lg-6 col-md-6 mt-30" key={i}>
							<div className="single-pricing-box">
								<div className="pricing-head">
									<h4 className="sub-title">{item.title}</h4>
									<h2 className="price">
										<span>$</span>
										{item.price}
									</h2>
									<p>{item.freightType}</p>
								</div>
								<ul>
									{item.features.map((feature, index) => (
										<li key={index}>
											<i className="las la-check"></i> {feature}
										</li>
									))}
								</ul>
								<Link href={item.href} className="site-btn">
									Choose Plan
								</Link>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default PricingCards;
