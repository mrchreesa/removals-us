import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import ExpressCourier from "@/components/sections/service-details/express-courier";
import React from "react";

function ExpressCourierPage({}) {
  return (
    <div>
      <Breadcrumb
        bgClass="express_courier"
        title="Express Courier"
        desc="As its name implies, the express delivery service is exclusively known for collecting and delivering parcels to destinations within a stipulated area on the same day. Their reliable delivery speed makes them ideal for organisations relying on private."
        href="/pricing"
        btnText="Our Plan"
      />
      <ExpressCourier />
    </div>
  );
}

export default ExpressCourierPage;
