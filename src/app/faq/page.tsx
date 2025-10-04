import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import Faq from "@/components/sections/faq/faq";
import React from "react";

function FaqPage({}) {
  return (
    <div>
      <Breadcrumb
        bgClass="faq-bg"
        title="FAQ"
        desc="We delivery products Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse provident explicabo atque numquam enim debitis earum minus, perferendis sed ipsum."
        href="/services"
        btnText="Our Services"
      />
      <Faq />
    </div>
  );
}

export default FaqPage;
