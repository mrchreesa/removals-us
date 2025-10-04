"use client";
import Testimonial1Card from "@/components/shared/card/testimonial1-card";
import { Testimonial1CardData } from "@/data/testimonial1-card-seeds";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";

function Testimonial1({}) {
  return (
    <div className="testimonial-area section-padding pt-150">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-12">
            <div className="counter-wrap-2">
              <div className="counter">
                <div className="counter-inner">
                  <div className="counter-num">
                    <h2 className="counting">25</h2>
                  </div>
                  <div className="counter-bg">
                    <Image
                      src="/img/icon/courier.png"
                      alt="img"
                      width={50}
                      height={50}
                    />
                  </div>
                </div>
                <div className="counter-content">
                  <p>Years of Experience in Courier Services</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-7 offset-lg-1 col-12">
            <div className="testimonial-wrap-2">
              <Swiper
                modules={[Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                speed={3000}
                loop={true}
                autoplay={{ delay: 2000, disableOnInteraction: false }}
              >
                {Testimonial1CardData &&
                  Testimonial1CardData.map((item, i) => (
                    <SwiperSlide key={i}>
                      <Testimonial1Card testimonial1CardData={item} />
                    </SwiperSlide>
                  ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonial1;
