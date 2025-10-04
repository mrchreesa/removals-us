"use client";
import MainBtn from "@/components/shared/button/main-btn";
import Feature1Card from "@/components/shared/card/feature1-card";
import SectionTitle from "@/components/shared/section/section-title";
import { Feature1CardData } from "@/data/feature1-card-seeds";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";
import ExperiaPopup from "../service-details/experia-popup";
import ReactPlayer from "react-player";

interface props {
  featureVideo?: boolean;
}

function Feature1({ featureVideo = true }: props) {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <div
      className={`feature-area dark-bg section-padding ${
        featureVideo ? "pb-0" : ""
      } `}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-6 col-lg-5">
            <SectionTitle
              subTitle="Secured, Fastest & Reliable Delivery Service!"
              title="Since during our launch, to deliver high value package."
              textColor="text-white"
            />
          </div>
          <div className="offset-xl-1 col-xl-5 col-lg-6 offset-lg-1">
            <div className="feature-right-content">
              <p className="text-white">
                Company providing its own fulfilment to a domestic depot, which
                is then picked up by the courier and distributed to customers,
                or couriers pick up packages directly from the vendor.
              </p>
              <p className="text-white">
                The process of courier or parcel delivery depends on the
                company, contract, location and a variety of other factors.
              </p>
            </div>
          </div>
        </div>

        <div className="feature-item-wrap">
          <Swiper
            className="feature-slider"
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            slidesPerGroup={4}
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
                slidesPerView: 4,
                spaceBetween: 40,
              },
            }}
          >
            {Feature1CardData &&
              Feature1CardData.map((item, i) => (
                <SwiperSlide key={i}>
                  <Feature1Card feature1CardData={item} />
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
        {featureVideo && (
          <div className="row mt-100">
            <div className="col-12 col-lg-4">
              <div className="more-feature">
                <p className="text-white">
                  If you have any delivery queries, don't hesitate to contact
                  our team, or you can also phone call us anytime.
                  <Link href="tel:01061245741"> +8801171022377</Link>
                </p>
                <MainBtn
                  href="quotation"
                  text="Get Quote"
                  className="border-btn"
                />
              </div>
            </div>
            <div className="col-12 col-lg-8  ">
              <div className="video-section">
                {isClient && (
                  <ExperiaPopup
                    trigger={
                      <span className="popup-video video-play-btn mfp-iframe cursor-pointer ">
                        <i className="las la-play"></i>
                        <span>watch our video!</span>
                      </span>
                    }
                  >
                    <ReactPlayer
                      width="100%"
                      height={500}
                      url="https://www.youtube.com/watch?v=hvSq38FChGU"
                      controls
                    />
                  </ExperiaPopup>
                )}
              </div>
              <div className="pop-up-video">
                {isClient && (
                  <ExperiaPopup
                    trigger={
                      <span className="video-play-btn mfp-iframe cursor-pointer">
                        <i className="las la-play"></i>
                      </span>
                    }
                  >
                    <ReactPlayer
                      width="100%"
                      height={500}
                      url="https://www.youtube.com/watch?v=hvSq38FChGU"
                      controls
                    />
                  </ExperiaPopup>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Feature1;
