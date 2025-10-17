"use client";

import FaqItem from "@/components/shared/card/faq-item";
import SectionTitle from "@/components/shared/section/section-title";
import { faqData } from "@/data/faq-item-seeds";
import React, { useState } from "react";

function Faq({}) {
	const [showItem, setShowItem] = useState<number | null>(null);
	return (
		<div className="faq-section section-padding ">
			<div className="container">
				<div className="row">
					<div className="col-xl-8 col-lg-8">
						<SectionTitle subTitle="If you don't know, find out" title="Frequently Asked Question" />
						<div className="accordion faqs" id="accordionFaq">
							{faqData.map((faq, index) => (
								<FaqItem key={faq.id} id={index} question={faq.question} answer={faq.answer} setShowItem={setShowItem} showItem={showItem} />
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Faq;
