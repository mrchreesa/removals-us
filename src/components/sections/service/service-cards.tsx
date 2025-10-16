import ServiceCard from "@/components/shared/card/service2-card";
import { Service2CardData } from "@/data/service2-card-seeds";
import React from "react";

// Service Cards In /services page
function ServiceCards({}) {
	return (
		<div className="service-area section-padding pb-0 !pt-10">
			<div className="container">
				<div className="service-item-wrap-2">
					<div className="row">
						{Service2CardData &&
							Service2CardData.map((item, i) => (
								<div className="w-full col-xl-6 col-lg-6 col-md-6 col-12 mb-100 z-10 d-flex" key={i}>
									<ServiceCard service2CardData={item} />
								</div>
							))}
					</div>
				</div>
			</div>
		</div>
	);
}

export default ServiceCards;
