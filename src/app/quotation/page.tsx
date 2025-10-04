import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import Quotation1 from "@/components/sections/quotation/quotation1";
import React from "react";

function QuotationPage({}) {
  return (
    <div>
      <Breadcrumb
        bgClass="quote-bg"
        title="Quotation"
        desc="We delivery products Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse provident explicabo atque numquam enim debitis earum minus, perferendis sed ipsum."
        href="/contact"
        btnText="Contact Us"
      />
      <Quotation1 type="pageType" />
    </div>
  );
}

export default QuotationPage;
