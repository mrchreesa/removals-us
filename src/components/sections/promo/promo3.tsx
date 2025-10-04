import Image from "next/image";
import Link from "next/link";
import React from "react";

function Promo3({}) {
  return (
    <div className="promo-area">
      <div className="container">
        <div className="row gx-0">
          <div className="col-xl-3 col-lg-3 col-md-6 col-12">
            <div className="quick_contact">
              <div className="contact-icon">
                <i className="las la-phone-volume"></i>
              </div>
              <div className="contact-body">
                <h6>Quick Contact </h6>
                <p>
                  email:
                  <Link href="mailto:info@ecofix.com">info@ecofix.com</Link>
                </p>
                <p>
                  phone: <Link href="tel:992688272500">+99 268 827 2500</Link>
                </p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-3 col-md-6 col-12">
            <div className="quick_contact">
              <div className="contact-icon">
                <i className="las la-map-marked-alt"></i>
              </div>
              <div className="contact-body">
                <h6>Our Location </h6>
                <p>
                  2307 Beverley Rd Brooklyn, <br /> New York, United States.
                </p>
              </div>
            </div>
          </div>
          <div className="offset-xl-1 col-xl-5 offset-lg-1 col-lg-5">
            <div className="promo-wrapper">
              <div className="promo-inner">
                <div className="promo-icon">
                  <Image
                    src="/img/icon/courier.png"
                    alt="img"
                    width={60}
                    height={60}
                  />
                </div>
                <div className="promo-content">
                  <h3 className="promo-heading">
                    Residential & Commercial Fastest Delivery Service!
                  </h3>
                  <p className="promo-desc">
                    Experia offers Parcel & Courier services <br /> in your
                    local area.
                  </p>
                  <p></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Promo3;
