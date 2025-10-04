"use client";
import { Testimonial1CardData } from "@/data/testimonial1-card-seeds";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Testimonial3Card from "@/components/shared/card/testimonial3-card";

function Testimonial3({}) {
  return (
    <div className="testimonial-area section-padding">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="testimonial-wrap">
              <Swiper
                modules={[Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                speed={3000}
                loop={true}
                autoplay={{ delay: 2000, disableOnInteraction: false }}
                breakpoints={{
                  640: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 40,
                  },
                  1024: {
                    slidesPerView: 2,
                    spaceBetween: 40,
                  },
                }}
              >
                {Testimonial1CardData &&
                  Testimonial1CardData.map((item, i) => (
                    <SwiperSlide key={i}>
                      <Testimonial3Card testimonial1CardData={item} />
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

export default Testimonial3;
