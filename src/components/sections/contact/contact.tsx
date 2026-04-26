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
										<h3>Get an estimate for delivery &amp; parcel service?</h3>
									</div>
									<div className="contact-meta-info">
										<div className="contact-single-info">
											<i className="las la-map-marker-alt"></i>
											<h6>Address</h6>
											<p>200 W Jackson Blvd, Suite 1500, Chicago, IL 60606</p>
										</div>
										<div className="contact-single-info">
											<i className="las la-phone"></i>
											<h6>Phone</h6>
											<p>
												<a href="tel:+13125550198" className="text-white hover:text-white/90 visited:text-white no-underline hover:opacity-90">
													(312) 555-0198
												</a>
											</p>
										</div>
										<div className="contact-single-info">
											<i className="las la-envelope"></i>
											<h6>Email</h6>
											<p>
												<a href="mailto:info@fantasticmoves.com" className="text-white hover:text-white/90 visited:text-white no-underline hover:opacity-90">
													info@fantasticmoves.com
												</a>
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="col-lg-7">
							<div className="pl-lg-1 xl:pl-2">
								<div className="section-title">
									<p>Let&apos;s Get In Touch</p>
									<h2>Send Us a Message</h2>
								</div>
								<p className="text-gray-600 text-base leading-relaxed max-w-2xl mb-8">
									Tell us how we can help. If you prefer, call or email us using the details in the left column—we&apos;re happy to assist.
								</p>
								<div className="contact_form rounded-2xl border-2 border-gray-100 bg-gradient-to-br from-slate-50/90 via-white to-blue-50/30 p-6 sm:p-8 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100/80">
									<form action="/inc/sendemail.php" name="contact-form" id="contactForm" method="POST" className="space-y-6" noValidate>
										<div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
											<div className="space-y-2">
												<label htmlFor="contact-name" className="block text-sm font-semibold text-gray-800">
													Name
												</label>
												<input
													id="contact-name"
													type="text"
													name="name"
													placeholder="Jane Cooper"
													autoComplete="name"
													className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-gray-900 shadow-sm transition placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100/80"
												/>
											</div>
											<div className="space-y-2">
												<label htmlFor="contact-email" className="block text-sm font-semibold text-gray-800">
													Email
												</label>
												<input
													id="contact-email"
													type="email"
													name="email"
													placeholder="you@example.com"
													autoComplete="email"
													className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-gray-900 shadow-sm transition placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100/80"
												/>
											</div>
											<div className="space-y-2">
												<label htmlFor="contact-phone" className="block text-sm font-semibold text-gray-800">
													Phone
												</label>
												<input
													id="contact-phone"
													type="tel"
													name="phone"
													placeholder="(555) 123-4567"
													autoComplete="tel"
													className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-gray-900 shadow-sm transition placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100/80"
												/>
											</div>
											<div className="space-y-2">
												<label htmlFor="contact-subject" className="block text-sm font-semibold text-gray-800">
													Subject
												</label>
												<input
													id="contact-subject"
													type="text"
													name="Subject"
													placeholder="Moving date, service type, etc."
													className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-gray-900 shadow-sm transition placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100/80"
												/>
											</div>
										</div>
										<div className="space-y-2">
											<label htmlFor="contact-message" className="block text-sm font-semibold text-gray-800">
												Message
											</label>
											<textarea
												id="contact-message"
												name="message"
												rows={5}
												placeholder="How can we help? Include any details that will make your estimate or booking easier."
												className="min-h-[150px] w-full resize-y rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-gray-900 shadow-sm transition placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100/80"
											/>
										</div>
										<div className="pt-1">
											<button
												disabled
												type="submit"
												name="submit"
												className="main-btn primary inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold shadow-md shadow-blue-500/10 transition enabled:hover:scale-[1.02] enabled:hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
											>
												Send message
												<i className="las la-arrow-right" aria-hidden="true" />
											</button>
										</div>
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Contact;
