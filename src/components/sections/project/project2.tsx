"use client";
import Project2Card from "@/components/shared/card/project2-card";
import SectionTitle from "@/components/shared/section/section-title";
import { Project2CardData } from "@/data/project2-card-seeds";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
interface Project2Props {
  paddingClass?: string;
}
function Project2({ paddingClass }: Project2Props) {
  return (
    <div className={`project-area gray-bg ${paddingClass}`}>
      <div className="container">
        <div className="row">
          <div className="col-lg-8 justify-content-center">
            <SectionTitle
              subTitle="Innovation, Quality And Continuous Improvement"
              title="Recent Delivered Package & Parcel Supplies"
            />
          </div>
        </div>
        <div className="project-wrap-2 mt-10">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            slidesPerGroup={3}
            speed={2000}
            loop={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
            }}
          >
            {Project2CardData &&
              Project2CardData.map((item, i) => (
                <SwiperSlide key={i}>
                  <Project2Card project2CardData={item} />
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

export default Project2;
