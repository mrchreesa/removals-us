import Image from "next/image";
import React from "react";

function Hero3({}) {
  return (
    <div id="home-3" className="hero-area">
      <div className="single-slide-item hero-area-bg-6">
        <div className="overlay"></div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-7  ">
              <div className="hero-area-content">
                <div className="section-title">
                  <h1>Home Delivery Packages in Right Choice</h1>
                  <p>
                    Experia is a household name for having been the pioneer of
                    Courier and Parcel Services in the country from the
                    Corporate Clients to the average person.
                  </p>
                </div>
                <div className="slide-action">
                  <Image
                    src="/img/icon/process/1.png"
                    alt="img"
                    width={64}
                    height={64}
                  />
                  <Image
                    src="/img/icon/process/2.png"
                    alt="img"
                    width={64}
                    height={64}
                  />
                  <Image
                    src="/img/icon/process/3.png"
                    alt="img"
                    width={64}
                    height={64}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero3;
