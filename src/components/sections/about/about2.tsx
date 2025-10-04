import MainBtn from "@/components/shared/button/main-btn";
import SectionTitle from "@/components/shared/section/section-title";
import React from "react";

function About2({}) {
  return (
    <div className="about-area gray-bg about-2 section-padding">
      <div className="about-wrap">
        <div className="about-left  position-relative ">
          <div className="about-bg-wrap bg-cover"></div>
        </div>
        <div className="about-content-wrap">
          <div className="about-content-inner">
            <SectionTitle
              subTitle="Complete Domestic and International Courier Services"
              title="We Delivering Best Global Logistics Solutions"
            />
            <div className="about-content">
              <div className="row">
                <div className="col-lg-12">
                  <div className="about-content-left">
                    <p className="highlight">
                      Courier companies and delivery agency stay on the ground
                      and do most of the authority to ensure that customers get
                      their orders on time, is greatly dependent on the kind of
                      courier company.
                    </p>
                  </div>
                </div>
              </div>
              <div className="about-list-wrap">
                <div className="row">
                  <div className="col-12 col-md-6">
                    <div className="list-content">
                      <p>
                        What service Lorem ipsum dolor sit amet consectetur
                        adipisicing elit. Alias, fugiat!?
                      </p>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="about-feature-list">
                      <ul className="list-unstyled feature-list">
                        <li>
                          <i className="las la-check"></i>Reliability and
                          Sustainable
                        </li>
                        <li>
                          <i className="las la-check"></i>Fast & Secured
                          Deliveries
                        </li>
                        <li>
                          <i className="las la-check"></i>World Wide Shipping
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <MainBtn
                href="/about"
                text="Learn More"
                className="primary mt-30"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About2;
