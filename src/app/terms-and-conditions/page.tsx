import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import React from "react";

function TermsAndConditionsPage() {
	return (
		<div>
			<Breadcrumb bgClass="about-bg" title="Terms & Conditions" desc="Please read our terms and conditions carefully before using our services." href="/contact" btnText="Contact Us" />

			<section className="terms-section ptb-100">
				<div className="container">
					<div className="row">
						<div className="col-lg-12">
							<div className="terms-content">
								<p className="text-muted mb-4">
									<strong>Effective date: October 2026</strong>
								</p>

								<p className="mb-4">Welcome to Fantastic Moves Ltd, London's trusted removals and courier specialists. By booking or using our services, you agree to be bound by these Terms & Conditions ("Terms").</p>

								<hr className="my-3" />

								<h2 className="mb-4">1. About Us</h2>
								<div className="mb-4">
									<p>
										<strong>Fantastic Moves Ltd</strong>
									</p>
									<p>
										<strong>Company Number:</strong> 13926497
									</p>
									<p>
										<strong>Registered Address:</strong> 1 Larchfield House, Highbury Estate, London, N5 2DE
									</p>
									<p>📞 0203 793 9350 | 📧 info@fantasticmoves.co.uk</p>
									<p>🌐 www.fantasticmoves.co.uk</p>
									<p className="mt-3">We are a professional removals and courier company serving London and the UK, offering house and office removals, courier transport, packing services, and storage assistance.</p>
								</div>

								<hr className="my-3" />

								<h2 className="mb-4">2. Services Covered</h2>
								<ul className="mb-4">
									<li>Home & Office Removals</li>
									<li>Courier & Delivery Transport (Local & Nationwide)</li>
									<li>Packing & Unpacking Services (£50/hr for 2 packers, +VAT)</li>
									<li>Furniture Dismantling/Reassembly</li>
									<li>Man & Van Hire in London</li>
									<li>Long-Distance and Same-Day Moves</li>
								</ul>

								<hr className="my-3" />

								<h2 className="mb-4">3. Quotations & Bookings</h2>
								<ul className="mb-4">
									<li>Quotes are based on the details you provide (addresses, access, inventory, dates, etc.).</li>
									<li>Any changes may result in a price adjustment.</li>
									<li>Quotes remain valid for 30 days.</li>
									<li>Booking confirmation requires full payment via our website prior to the move date.</li>
									<li>If payment is not received before the scheduled date, the booking may be cancelled or delayed.</li>
								</ul>

								<hr className="my-3" />

								<h2 className="mb-4">4. Additional Work & Time</h2>
								<ul className="mb-4">
									<li>If the move takes longer than estimated due to unforeseen circumstances (extra items, poor access, waiting times, disassembly, etc.), additional hourly charges will apply.</li>
									<li>All additional work or waiting time will be billed at our standard hourly rate plus VAT.</li>
									<li>Any changes to scope will be communicated on-site before continuing.</li>
								</ul>

								<hr className="my-3" />

								<h2 className="mb-4">5. Congestion, Tolls & Parking</h2>
								<ul className="mb-4">
									<li>The customer is responsible for all parking costs, tolls, congestion charges, ULEZ charges, and any similar fees.</li>
									<li>If suitable parking is not available and the van must park further than 20 metres from the property, a 10% surcharge per extra 10 metres will be added to the total cost.</li>
									<li>Parking fines caused by lack of customer arrangements may be charged directly to the customer.</li>
								</ul>

								<hr className="my-3" />

								<h2 className="mb-4">6. Payment Terms</h2>
								<ul className="mb-4">
									<li>All payments are processed securely via our website or approved invoice links.</li>
									<li>Services are subject to VAT at the prevailing rate.</li>
									<li>Late or failed payments may incur interest or result in service suspension.</li>
									<li>Deposits, where applicable, are non-refundable except where stated otherwise in Section 8.</li>
								</ul>

								<hr className="my-3" />

								<h2 className="mb-4">7. Insurance & Liability</h2>
								<p className="mb-3">We take pride in delivering a professional, careful, and reliable service. However, certain limits apply to our liability and cover:</p>

								<h3 className="h5 mb-3">7.1 Standard Goods in Transit Cover</h3>
								<ul className="mb-4">
									<li>Standard cover up to £10,000 per vehicle (subject to policy terms).</li>
									<li>Minor damages (e.g. scratches, marks, small dents) will be compensated up to £100 per item.</li>
									<li>If an item is beyond use, compensation will be based on fair market value, capped at £450 unless declared otherwise.</li>
									<li>For any undeclared item worth over £450, our maximum liability is £450.</li>
								</ul>

								<h3 className="h5 mb-3">7.2 Antiques & Valuables</h3>
								<ul className="mb-4">
									<li>Antiques, collectibles, jewellery, artwork, and fragile items are not covered unless their full value has been declared in writing before the move and an additional insurance package purchased.</li>
								</ul>

								<h3 className="h5 mb-3">7.3 Exclusions</h3>
								<p className="mb-2">We are not liable for:</p>
								<ul className="mb-4">
									<li>Items packed by the customer without adequate protection</li>
									<li>Electrical or mechanical failure (unless due to external damage)</li>
									<li>Pre-existing damage or weak structural items</li>
									<li>Weather-related or unavoidable transit issues</li>
									<li>Indirect loss (loss of profit, emotional distress, or business loss)</li>
								</ul>

								<hr className="my-3" />

								<h2 className="mb-4">8. Cancellations & Refunds</h2>
								<ul className="mb-4">
									<li>
										<strong>48 hours' notice or more</strong> → No charge or deposit refund (if applicable)
									</li>
									<li>
										<strong>24–48 hours</strong> → 50% of booking charge
									</li>
									<li>
										<strong>Less than 24 hours or same-day</strong> → Full booking charge (non-refundable)
									</li>
									<li>If the customer is unavailable or access is denied on the move date, the full booking charge will apply.</li>
									<li>Rescheduling is permitted with 48 hours' notice subject to availability.</li>
								</ul>

								<hr className="my-3" />

								<h2 className="mb-4">9. Customer Responsibilities</h2>
								<p className="mb-2">You must:</p>
								<ul className="mb-4">
									<li>Ensure accurate details and item lists are provided.</li>
									<li>Declare fragile, oversized, or high-value items before booking.</li>
									<li>Arrange legal and safe parking near your premises.</li>
									<li>Be present or appoint a representative for loading and delivery.</li>
									<li>Secure all valuables and personal effects separately.</li>
									<li>Avoid transporting prohibited, illegal, or hazardous items.</li>
								</ul>
								<p className="mb-4">
									<strong>Failure to comply may void insurance cover and result in extra charges.</strong>
								</p>

								<hr className="my-3" />

								<h2 className="mb-4">10. Delays & Force Majeure</h2>
								<p className="mb-2">Fantastic Moves Ltd will not be liable for delays or cancellations caused by:</p>
								<ul className="mb-4">
									<li>Traffic, road closures, accidents, or breakdowns</li>
									<li>Strikes, weather events, or natural disasters</li>
									<li>Actions of third parties or lack of access at delivery</li>
								</ul>
								<p className="mb-4">We will make every reasonable effort to complete the job as soon as possible.</p>

								<hr className="my-5" />

								<h2 className="mb-4">11. Subcontractors</h2>
								<p className="mb-4">We may engage professional subcontractors or partner carriers to complete your job. All partners are insured and quality-checked, but the Company retains full responsibility for customer service and adherence to these Terms.</p>

								<hr className="my-3" />

								<h2 className="mb-4">12. Complaints</h2>
								<p className="mb-4">
									All claims or complaints must be submitted in writing to <a href="mailto:info@fantasticmoves.co.uk">info@fantasticmoves.co.uk</a> within 72 hours of delivery. Include photos, receipts, and details of the issue. We respond to all written claims within 7 working days.
								</p>

								<hr className="my-3" />

								<h2 className="mb-4">13. Limitation of Liability</h2>
								<ul className="mb-4">
									<li>Maximum liability per job is limited to the value of the job or the declared item value, whichever is lower.</li>
									<li>We are not responsible for indirect losses or third-party delays.</li>
									<li>No claim shall exceed £450 for undeclared items or £100 for minor damages.</li>
									<li>Higher cover is available through our optional insurance upgrade.</li>
								</ul>

								<hr className="my-5" />

								<h2 className="mb-4">14. Website Use & Privacy</h2>
								<ul className="mb-4">
									<li>You agree to use our website lawfully and not submit false information.</li>
									<li>All content (text, images, logos) is property of Fantastic Moves Ltd.</li>
									<li>We comply with UK GDPR and protect all personal data securely.</li>
								</ul>

								<hr className="my-5" />

								<h2 className="mb-4">15. Governing Law & Jurisdiction</h2>
								<p className="mb-4">These Terms are governed by English law. All disputes are subject to the exclusive jurisdiction of the courts of England & Wales.</p>

								<hr className="my-5" />

								<h2 className="mb-4">16. SEO Summary</h2>
								<p className="mb-4">Fantastic Moves Ltd – Professional house removals, office relocations, man & van hire, courier deliveries, and packing services in London and across the UK. Fully insured, reliable, and rated among the best London moving companies for affordability, care, and customer satisfaction.</p>

								<hr className="my-5" />

								<div className="alert alert-success">
									<h3 className="h5 mb-3">✅ Summary of Added Protections & Clauses:</h3>
									<ul className="mb-0">
										<li>Congestion/toll & parking distance surcharges</li>
										<li>Antiques & high-value item exclusions</li>
										<li>Minor damage limit & £450 undeclared cap</li>
										<li>Payment via website before service</li>
										<li>Automatic hourly/extra work clause</li>
										<li>10% distance surcharge rule</li>
										<li>GDPR compliance & subcontractor oversight</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}

export default TermsAndConditionsPage;
