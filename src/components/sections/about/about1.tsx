"use client";

import MainBtn from "@/components/shared/button/main-btn";
import SectionTitle from "@/components/shared/section/section-title";
import Image from "next/image";
import React from "react";
import CountUp from "react-countup";

function About1({}) {
  return (
    <div className="about-area section-padding">
      <div className="container">
        <div className="row">
          <div className="col-xl-5 col-lg-5 order-2 order-lg-1">
            <div className="about-img      ">
              <Image
                src="/img/about/1.jpg"
                alt="img"
                style={{
                  width: "100%",
                  height: "auto",
                }}
                width={436}
                height={654}
              />
              <div className="about-counter animated">
                <div className="counter-icon">
                  <Image
                    src="/img/icon/courier.png"
                    alt="img"
                    width={64}
                    height={64}
                  />
                </div>
                <div className="counter-number">
                  <span className="counting">
                    <CountUp end={154} enableScrollSpy={true} />
                  </span>
                </div>
                <h6>World Wide Branch</h6>
              </div>
            </div>
          </div>
          <div className="col-xl-7 col-lg-7 order-1 order-lg-2">
            <div className="about-content-wrap">
              <SectionTitle
                subTitle="Entire Domestic and International Courier Services"
                title="We Are Providing best way of Courier & Parcel Delivery!"
              />
              <div className="about-content">
                <div className="row">
                  <div className="col-12 col-lg-7">
                    <div className="about-content-left">
                      <p className="highlight mb-30">
                        We provide the trustworthy to deliver any packages with
                        our latest technologies, also provide secured & on time
                        service!
                      </p>
                      <p>
                        Courier companies and delivery agency stay on the ground
                        and do most of the authority to ensure that customers
                        get their orders on time, is greatly dependent on the
                        kind of courier company.
                      </p>
                      <MainBtn
                        href="/about"
                        text="Learn More"
                        className="primary d-none d-lg-inline-block mt-30"
                      />
                    </div>
                  </div>
                  <div className="col-12 col-lg-5">
                    <div className="about-content-right">
                      <p>
                        What service Lorem ipsum dolor sit amet consectetur
                        adipisicing elit. Alias, fugiat!?
                      </p>
                      <ul className="list-unstyled feature-list mt-30">
                        <li>
                          <i className="las la-check"></i>Reliability and
                          Trustworthy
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About1;
