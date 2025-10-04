import React from "react";
import ServiceDetails from "./service-details";

function ExpressCourier({}) {
  return (
    <div>
      <ServiceDetails
        img="/img/service-details/express_courier.jpg"
        text1="As its name implies, the express delivery service is exclusively known for collecting and delivering parcels to destinations within a stipulated area on the same day. Their reliable delivery speed makes them ideal for organisations relying on private and confidential communications."
        text2="This courier service is the most used and cost-effective service to send parcels to any destination. It is common for delivery services to prioritise a package's weight over its size. Unlike expedited delivery services, these companies ensure that your packages arrive within two to three days from processing, making them more cost-effective than faster delivery services."
        lisText1="Same-day collection availability"
        lisText2="Delivery time: 24h-72h"
        lisText3="Parcels up to 70kg"
        text3="This option is a good one if you know the weight of your expected package. If you’re uncertain though, then you may want to think of other options. They’ll surely offer a variety of delivery options, including some of the others on this list. Generally, though, most standard delivery services will transport packages by truck in 2 or 3 days."
        text4="If you think the same day delivery service is fast, then you’ll find rush and immediate deliveries amazing. Rush and on-demand deliveries are for those who need it as soon as possible. You won’t need to wait more than half a day to get your deliveries this way."
      />
    </div>
  );
}

export default ExpressCourier;
