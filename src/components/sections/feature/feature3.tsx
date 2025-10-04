"use client";
import Feature1Card from "@/components/shared/card/feature1-card";
import Quotation1Form from "@/components/shared/form/quotation1-form";
import SectionTitle from "@/components/shared/section/section-title";
import { Feature1CardData } from "@/data/feature1-card-seeds";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";

function Feature3({}) {
  return (
    <div className="feature-area dark-bg section-padding">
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
      </div>
      <div className="container">
        <div className="contact-wrapper  ">
          <div className="row">
            <div className="col-lg-5 col-12">
              <div className="contact-image-card">
                <div className="contact-content">
                  <div className="contact-top">
                    <p>
                      As a world wide distributor of solar supplies we endeavor
                      provide fast and knowledgeable service, we can get all the
                      materials you need by sea or air.
                    </p>
                    <Link href="/contact">
                      <i className="las la-arrow-right"></i>Global Office Map
                    </Link>
                  </div>

                  <div className="contact-bottom">
                    <ul>
                      <li className="contact-info">
                        <i className="las la-phone"></i>
                        <p>Emergency Line: (002) 01061245741</p>
                      </li>
                      <li className="contact-info">
                        <i className="las la-map-marker"></i>
                        <p>Location: Broklyn, New York, USA</p>
                      </li>
                      <li className="contact-info">
                        <i className="las la-clock"></i>
                        <p>Mon-Fri: 08.00 a.m. - 9.00 p.m.</p>
                      </li>
                    </ul>
                    <Link href="/contact" className="main-btn white">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7 col-12">
              <div className="quotation-wrap pt-0">
                <div className="quotation-inner">
                  <h5 className="quotation-heading">Request A Quote</h5>
                  <p className="quotation-desc">
                    We take great pride in everything that we do, control over
                    products allows us to ensure our customers receive the best
                    quality service.
                  </p>
                  <Quotation1Form />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feature3;
