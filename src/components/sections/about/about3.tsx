import MainBtn from "@/components/shared/button/main-btn";
import SectionTitle from "@/components/shared/section/section-title";
import Image from "next/image";
import React from "react";

function About3({}) {
  return (
    <div className="about-area about-3 section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-12 col-sm-12   ">
            <div className="info-content-area-2">
              <SectionTitle
                subTitle="You Know About Us!"
                title="We are Leading in the World of Delivery Services!"
              />
              <p className="text-black">
                <b>
                  Experia Delivery Services Inc. is an reknown logistics
                  management and international shipping company, that provides
                  exceptional services to commercial clients, private
                  individuals and agents worldwide.
                </b>
              </p>
              <p>
                We are flexible in our ability to adapt to customer’s
                requirements, be it collection or delivery times/places or
                billing procedures. The strength of our company lies in our
                staff. Our main objective is to get your shipment safely to its
                exact destination in the same condition.{" "}
              </p>
              <br />

              <div className="signature-wrap">
                <MainBtn
                  href="/about"
                  text="Learn More"
                  className="primary d-none d-md-block"
                />
                <div className="signature-body">
                  <h6>Michael Brian</h6>
                  <p>Managing Director</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-12 col-sm-12 text-right      ">
            <div className="about_image_3 text-end">
              <Image
                src="/img/about/3.jpg"
                alt="img"
                style={{
                  width: "100%",
                  height: "auto",
                }}
                width={476}
                height={604}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About3;
