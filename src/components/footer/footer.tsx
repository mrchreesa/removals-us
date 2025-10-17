import React from "react";
import FooterBottom from "./footer-bottom";
import Image from "next/image";
import { FooterCompanyData, FooterServiceData } from "@/data/footer-seeds";
import Link from "next/link";

function Footer({}) {
	return (
		<div>
			<footer className="footer-area">
				<div className="container">
					<div className="footer-up">
						<div className="row">
							<div className="col-lg-4 col-md-6 col-sm-12  ">
								<div className="logo">
									<Image src="/img/logo.png" alt="experia-logo" width={60} height={60} />
									<span className="text-lg md:text-xl lg:text-2xl ml-3 font-extrabold tracking-tight text-gray-100 bg-clip-text hover:opacity-90 transition-opacity duration-200 whitespace-nowrap" style={{ fontFamily: "var(--font-urbanist)" }}>
										Fantastic Moves
									</span>
								</div>
								<div className="contact-info">
									<p>
										<b>Location:</b> 1 Larchfield House, Highbury Estate, London, N5 2DE
									</p>
									<p>
										<b>Phone:</b> 0203 793 9350
									</p>
									<p>
										<b>E-mail:</b> info@fantasticmoves.co.uk
									</p>
									<p>
										<b>Opening Hours:</b> 08:00 AM - 06:00 PM
									</p>
								</div>
							</div>
							<div className="col-lg-5 col-md-6 com-sm-12  ">
								<div className="row">
									<div className="col-lg-6 col-md-6 col-12">
										<h6>Company</h6>
										<ul>
											<li>
												{FooterCompanyData &&
													FooterCompanyData.map((item, i) => (
														<Link href={item.href} className="py-2" key={i}>
															{item.text}
														</Link>
													))}
											</li>
										</ul>
									</div>
									<div className="col-lg-6 col-md-6 col-12   ">
										<h6>Services</h6>
										<ul>
											<li>
												{FooterServiceData &&
													FooterServiceData.map((item, i) => (
														<Link href={item.href} className="py-2" key={i}>
															{item.text}
														</Link>
													))}
											</li>
										</ul>
									</div>
								</div>
							</div>

							<div className="col-lg-3 col-md-6  ">
								<div className="subscribe-form">
									<h6>Newsletter</h6>
									<form action="/">
										<input className="p-2.5" type="email" placeholder="Your email" />
										<button disabled={true} type="submit">
											<i className="las la-envelope"></i>
										</button>
									</form>
									<p>Stay tuned for our latest news</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</footer>
			<FooterBottom />
		</div>
	);
}

export default Footer;
