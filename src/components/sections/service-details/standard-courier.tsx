import React from "react";
import ServiceDetails from "./service-details";

function StandardCourier({}) {
  return (
    <div>
      <ServiceDetails
      
        img="/img/service-details/standard_courier.jpg"
        text1="Standard delivery services are just what they sound like. Their primary purpose is to ship normal packages in basically the same ways that the postal service does."
        text2="This courier service is the most used and cost-effective service to send parcels to any destination. It is common for delivery services to prioritise a package's weight over its size. Unlike expedited delivery services, these companies ensure that your packages arrive within two to three days from processing, making them more cost-effective than faster delivery services."
        lisText1="Sending Regular-Sized Parcels"
        lisText2="Parcels or suitcases up to 30kg"
        lisText3="Basic shipping insurance"
        text3="Standard courier shipping services follow a set guideline depending on where you live. Often, this means the package has to be under a certain weight to not incur extra charges. For the most part, the threshold for large packages is 50kg. Standard deliveries often take 2-3 days for your package to reach you. This is the best and cheapest way for you to get your package if you’re not in any rush. Standard delivery services also prioritize the weight of the package over its size."
        text4="This option is a good one if you know the weight of your expected package. If you’re uncertain though, then you may want to think of other options. They’ll surely offer a variety of delivery options, including some of the others on this list. Generally, though, most standard delivery services will transport packages by truck in 2 or 3 days.
"
      />
    </div>
  );
}

export default StandardCourier;
