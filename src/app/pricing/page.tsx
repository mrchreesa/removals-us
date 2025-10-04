import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import PricingCards from "@/components/sections/pricing/pricing-cards";
import React from "react";

function PricingPage({}) {
  return (
    <div>
      <Breadcrumb
        bgClass="price-bg"
        title="Pricing"
        desc="We delivery products Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse provident explicabo atque numquam enim debitis earum minus, perferendis sed ipsum."
        href="/contact"
        btnText="Contact Us"
      />
      <PricingCards />
    </div>
  );
}

export default PricingPage;
