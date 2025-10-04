"use client";

import SectionTitle from "@/components/shared/section/section-title";
import Image from "next/image";
import React from "react";
import CountUp from "react-countup";

function Process1({}) {
  return (
    <div className="fact-area sky-bg section-padding">
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-7">
            <div className="process-wrap">
              <SectionTitle
                subTitle="Dependable of Courier & Delivery Service!"
                title="Simple processing to deliver courier & parcel service"
                textColor="text-white"
              />

              <p className="text-white">
                The process of courier delivery depends on the company,
                contract, location and a variety of other factors. Either a
                company provides its own fulfilment.
              </p>
              <p className="text-white">
                We offer deliver, solutions, and services across the entire
                parcel value chain. We support our customers on their way to a
                more sustainable future{" "}
              </p>
              <div className="row">
                <div className="col-lg-4 col-md-4 col-sm-4 col-12">
                  <div className="single-process-area">
                    <div className="process-icon">
                      <Image
                        src="/img/icon/process/1.png"
                        alt="img"
                        width={64}
                        height={64}
                      />
                    </div>
                    <h5>
                      Order <br /> Received
                    </h5>
                  </div>
                </div>

                <div className="col-lg-4 col-md-4 col-sm-4 col-12">
                  <div className="single-process-area">
                    <div className="process-icon">
                      <Image
                        src="/img/icon/process/2.png"
                        alt="img"
                        width={64}
                        height={64}
                      />
                    </div>
                    <h5>
                      Packaging <br /> Process
                    </h5>
                  </div>
                </div>
                <div className="col-lg-4 col-md-4 col-sm-4 col-12">
                  <div className="single-process-area">
                    <div className="process-icon">
                      <Image
                        src="/img/icon/process/3.png"
                        alt="img"
                        width={64}
                        height={64}
                      />
                    </div>
                    <h5>
                      Package <br /> Delivered
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-4 offset-lg-1">
            <div className="counter-wrap">
              <div className="counter  ">
                <div className="counter-num">
                  <span className="odometer" data-count="6154">
                    <CountUp end={6154} enableScrollSpy={true} />
                  </span>
                  <h6>delivered packages</h6>
                </div>
                <div className="counter-desc">
                  <p>
                    Once your parcel has been carefully packaged and labelled,
                    it must be handed over to your chosen courier.
                  </p>
                </div>
              </div>
              <hr />
              <div className="counter  ">
                <div className="counter-num">
                  <span className="odometer" data-count="2512">
                    <CountUp end={2512} enableScrollSpy={true} />
                  </span>
                  <h6>expert employees</h6>
                </div>
                <div className="counter-desc">
                  <p>
                    Delivery drivers are given specific routes based on the
                    destination addresses of the packages they are assigned.
                  </p>
                </div>
              </div>
              <hr />
              <div className="counter  ">
                <div className="counter-num">
                  <span className="odometer" data-count="642">
                    <CountUp end={642} enableScrollSpy={true} />
                  </span>
                  <h6>total warehouse</h6>
                </div>
                <div className="counter-desc">
                  <p>
                    Your parcel is back on the move, on its way to the next
                    depot, where it will be sorted once more. The second depot
                    will be local.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Process1;
