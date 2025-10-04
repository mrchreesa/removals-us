import CourierServiceForm from "@/components/shared/form/courier-service-form";
import React from "react";

function CourierService() {
	return (
		<div className="courier-service-section py-10">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-12">
						<div className="courier-service-wrapper">
							<CourierServiceForm />
						</div>
					</div>
				</div>

				{/* Service Features */}
				<div className="row mt-5">
					<div className="col-md-4 text-center">
						<div className="service-feature">
							<div className="feature-icon">
								<i className="las la-clock"></i>
							</div>
							<h5>Fast & Reliable</h5>
							<p>Quick pickup and delivery with real-time tracking for peace of mind.</p>
						</div>
					</div>
					<div className="col-md-4 text-center">
						<div className="service-feature">
							<div className="feature-icon">
								<i className="las la-shield-alt"></i>
							</div>
							<h5>Fully Insured</h5>
							<p>Your items are protected with comprehensive insurance coverage.</p>
						</div>
					</div>
					<div className="col-md-4 text-center">
						<div className="service-feature">
							<div className="feature-icon">
								<i className="las la-pound-sign"></i>
							</div>
							<h5>Competitive Pricing</h5>
							<p>Transparent pricing with no hidden fees. Get the best value for your money.</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default CourierService;
