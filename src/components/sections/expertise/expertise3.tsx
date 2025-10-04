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
							<p className="text-white">We Provide Best Moving Systems</p>
							<h2 className="text-white">We Delivering The Best Global Logistics Solutions</h2>
						</div>
						<p className="text-white">Our expertise officer Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis tenetur impedit vitae temporibus, nesciunt perferendis?</p>
						<ProgressBarArea />
					</div>
				</div>
				<div className="col-lg-6">
					<div className="expertise-img position-relative">
						<Image src="/img/expertise.jpg" alt="Background Image" fill style={{ objectFit: "cover" }} quality={100} priority />
					</div>
					<div className="subscribed-wrap">
						<div className="subscribe-form">
							<h3>Join the community of over a million people</h3>
							<form action="/">
								<input type="email" placeholder="Your email" />
								<button type="submit">
									<i className="las la-envelope"></i>
								</button>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Expertise3;
