import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import StandardCourier from "@/components/sections/service-details/standard-courier";
import React from "react";

function StandardCourierPage({}) {
  return (
    <div>
      <Breadcrumb
        bgClass="standard_courier"
        title="Standard Courier"
        desc="Standard delivery services are just what they sound like. Their primary purpose is to ship normal packages in basically the same ways that the postal service does."
        href="/pricing"
        btnText="Our Plan"
      />
      <StandardCourier />
    </div>
  );
}

export default StandardCourierPage;
