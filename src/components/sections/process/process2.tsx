import SectionTitle from "@/components/shared/section/section-title";
import Image from "next/image";
import React from "react";

function Process2({}) {
  return (
    <div className="process-area bg-cover section-padding">
      <div className="container">
        <div className="row">
          <div className="offset-lg-2 col-lg-8 text-center">
            <SectionTitle
              subTitle="Courier Services Work Frequently World Wide"
              title="How We Work Customers"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-lg-3 col-md-6 col-sm-12  ">
            <div className="single-process-area text-center">
              <div className="process-icon">
                <Image
                  src="/img/icon/process/web.png"
                  alt="img"
                  width={60}
                  height={60}
                />
              </div>
              <h4>Apply Online</h4>
              <p>You can apply with details in online for our services.</p>
              <span className="count-big">01</span>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12  ">
            <div className="single-process-area text-center">
              <div className="process-icon">
                <Image
                  src="/img/icon/process/document.png"
                  alt="img"
                  width={60}
                  height={60}
                />
              </div>
              <h4>Documentation</h4>
              <p>Our experts check docs on submission as per policy.</p>
              <span className="count-big">02</span>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12  ">
            <div className="single-process-area text-center">
              <div className="process-icon">
                <Image
                  src="/img/icon/process/call-center.png"
                  alt="img"
                  width={60}
                  height={60}
                />
              </div>
              <h4>Processing</h4>
              <p>After reviewing your documents we will get in touch.</p>
              <span className="count-big">03</span>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12  ">
            <div className="single-process-area text-center">
              <div className="process-icon">
                <Image
                  src="/img/icon/process/package.png"
                  alt="img"
                  width={60}
                  height={60}
                />
              </div>
              <h4>Final Destination</h4>
              <p>You are all ready to deliver or supply your package.</p>
              <span className="count-big">04</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Process2;
