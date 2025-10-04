"use client";

import FaqItem from "@/components/shared/card/faq-item";
import SectionTitle from "@/components/shared/section/section-title";
import { faqData } from "@/data/faq-item-seeds";
import React, { useState } from "react";

function Faq({}) {
  const [showItem, setShowItem] = useState<number | null>(2);
  return (
    <div className="faq-section section-padding ">
      <div className="container">
        <div className="row">
          <div className="col-xl-8 col-lg-8">
            <SectionTitle
              subTitle="If you don't know, find out"
              title="Frequently Asked Question"
            />
            <div className="accordion faqs" id="accordionFaq">
              {faqData.map((faq, index) => (
                <FaqItem
                  key={faq.id}
                  id={index}
                  question={faq.question}
                  answer={faq.answer}
                  setShowItem={setShowItem}
                  showItem={showItem}
                />
              ))}
            </div>
          </div>
          <div className="col-xl-4 col-lg-4">
            <div className="question-section">
              <h6>Have any Question?</h6>
              <form action="sendemail.php">
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="Full Name"
                />
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="Your E-mail"
                />
                <textarea
                  name="message"
                  id="message"
                  cols={30}
                  rows={10}
                  required
                  placeholder="How can help you?"
                ></textarea>
                <button type="submit" className="main-btn white">
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Faq;
