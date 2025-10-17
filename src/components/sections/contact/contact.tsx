import Map from "@/components/shared/map/map";
import React from "react";

function Contact({}) {
	return (
		<div>
			<div className="contact-page section-padding pb-50">
				<div className="container">
					<div className="row gx-5">
						<div className="col-lg-5">
							<div className="contact-wrap">
								<div className="contact-inner">
									<div className="contact-headline">
										<h3>Get Quatation for Delivery & Parcel Service?</h3>
									</div>
									<div className="contact-meta-info">
										<div className="contact-single-info">
											<i className="las la-map-marker-alt"></i>
											<h6>Address</h6>
											<p>1 Larchfield House, Highbury Estate, London, N5 2DE </p>
										</div>
										<div className="contact-single-info">
											<i className="las la-phone"></i>
											<h6>Phone</h6>
											<p>02080905669</p>
										</div>
										<div className="contact-single-info">
											<i className="las la-envelope"></i>
											<h6>Mail</h6>
											<p>info@fantasticmoves.co.uk </p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="col-lg-7">
							<div className="section-title">
								<p>Let's Get In Touch</p>
								<h2>Send Us a Message</h2>
							</div>
							<p>Please put up a topic below related to your enquiry. If you don't find what you need fill out our contact form. For all enquiries please mail us using the below</p>
							<div className="contact_form">
								<form action="/inc/sendemail.php" name="contact-form" id="contactForm" method="POST" className="comment-one_form contact-form-validated" noValidate>
									<div className="row">
										<div className="col-xl-6">
											<div>
												<input className="p-1" type="text" placeholder="Your Name" name="name" />
											</div>
										</div>
										<div className="col-xl-6">
											<div>
												<input className="p-1" type="email" placeholder="Email Address" name="email" />
											</div>
										</div>
										<div className="col-xl-6">
											<div>
												<input className="p-1" type="text" placeholder="Phone Number" name="phone" />
											</div>
										</div>
										<div className="col-xl-6">
											<div>
												<input className="p-1" type="text" placeholder="Subject" name="Subject" />
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-xl-12">
											<div>
												<textarea className="p-1" name="message" placeholder="Write a Message" />
											</div>
											<button disabled={true} type="submit" name="submit" className="main-btn primary">
												Send Message<i className="las la-arrow-right"></i>
											</button>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Contact;
