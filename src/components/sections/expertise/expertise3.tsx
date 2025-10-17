"use client";
import React from "react";
import ProgressBarArea from "./progressbar-area";
import expertiseImage from "/img/expertise.jpg";
import Image from "next/image";

function Expertise3({}) {
	return (
		<div className="expertise-section dark-bg">
			<div className="row">
				<div className="col-lg-6   ">
					<div className="expertise-content">
						<div className="section-title">
							<p className="text-white">We Provide Best Courier and Delivery Solutions</p>
							<h2 className="text-white">We Delivering The Best Courier and Delivery Solutions</h2>
						</div>
						<p className="text-white">Our expertise officers are dedicated to providing the best possible service to our clients. We are committed to delivering the highest quality of service to our clients.</p>
						<ProgressBarArea />
					</div>
				</div>
				<div className="col-lg-6">
					<div className="expertise-img position-relative">
						<Image src="/img/project/2-2.png" alt="Background Image" fill style={{ objectFit: "cover" }} quality={100} priority />
					</div>
				</div>
			</div>
		</div>
	);
}

export default Expertise3;
