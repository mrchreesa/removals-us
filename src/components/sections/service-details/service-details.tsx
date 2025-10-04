"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import ExperiaPopup from "./experia-popup";
import ReactPlayer from "react-player";
import Link from "next/link";

interface ServiceDetailsProps {
  img: string;
  text1: string;
  text2: string;
  text3: string;
  text4: string;
  lisText1: string;
  lisText2: string;
  lisText3: string;
}

function ServiceDetails({
  img,
  text1,
  text2,
  text3,
  text4,
  lisText1,
  lisText2,
  lisText3,
}: ServiceDetailsProps) {
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className="service-details pb-50">
      <div className="container">
        <div className="row gx-5">
          <div className="col-xl-4 col-lg-5">
            <div className="service-details_sidebar">
              <div className="service-details_sidebar-service">
                <ul className="service-details_sidebar-service-list list-unstyled">
                  <li
                    className={`d-block ${
                      pathname === "/standard-courier" ? "current" : ""
                    }`}
                  >
                    <Link href="/standard-courier">
                      Standard Courier
                      <span>
                        <i className="las la-long-arrow-alt-right"></i>
                      </span>
                    </Link>
                  </li>
                  <li
                    className={`d-block ${
                      pathname === "/express-courier" ? "current" : ""
                    }`}
                  >
                    <Link href="/express-courier">
                      Express Courier
                      <span>
                        <i className="las la-long-arrow-alt-right"></i>
                      </span>
                    </Link>
                  </li>
                  <li
                    className={`d-block ${
                      pathname === "/pallet-courier" ? "current" : ""
                    }`}
                  >
                    <Link href="/pallet-courier">
                      Pallet Courier{" "}
                      <span>
                        <i className="las la-long-arrow-alt-right"></i>
                      </span>
                    </Link>
                  </li>
                  <li
                    className={`d-block ${
                      pathname === "/overnight-courier" ? "current" : ""
                    }`}
                  >
                    <Link href="/overnight-courier">
                      Overnight Courier
                      <span>
                        <i className="las la-long-arrow-alt-right"></i>
                      </span>
                    </Link>
                  </li>
                  <li
                    className={`d-block ${
                      pathname === "/international-courier" ? "current" : ""
                    }`}
                  >
                    <Link href="/international-courier">
                      International Courier
                      <span>
                        <i className="las la-long-arrow-alt-right"></i>
                      </span>
                    </Link>
                  </li>
                  <li
                    className={`d-block ${
                      pathname === "/ware-housing" ? "current" : ""
                    }`}
                  >
                    <Link href="/ware-housing">
                      Warehousing
                      <span>
                        <i className="las la-long-arrow-alt-right"></i>
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="need_help_img"></div>
              <div className="service-details_need-help">
                <h2 className="service-details_need-help-title">
                  Let's Help You for Advice
                </h2>
                <div className="service-details_need-help-icon">
                  <i className="las la-phone"></i>
                </div>
                <div className="service-details_need-help-contact">
                  <p>Call Anytime</p>
                  <Link href="tel:13077760608">+ 1 (307) 776-0608</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-8 col-lg-7">
            <div className="service-details_right">
              <div className="service-details_img">
                <Image
                  src={img}
                  alt="img"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                  width={768}
                  height={458}
                />
              </div>
              <div className="service-details_content">
                <h3 className="service-details_title">Overview</h3>
                <p className="service-details_text-1">{text1}</p>
                <br />
                <p className="service-details_text-2">{text2}</p>
                <ul className="list-unstyled service-list">
                  <li>
                    <i className="las la-check"></i>
                    {lisText1}
                  </li>
                  <li>
                    <i className="las la-check"></i>
                    {lisText2}
                  </li>
                  <li>
                    <i className="las la-check"></i>
                    {lisText3}
                  </li>
                </ul>
              </div>
              <div className="service_details_slider mt-30">
                <Swiper
                  modules={[Autoplay]}
                  spaceBetween={20}
                  slidesPerView={1}
                  speed={3000}
                  loop={true}
                  autoplay={{ delay: 2000, disableOnInteraction: false }}
                >
                  <SwiperSlide>
                    <div className="slider-image">
                      <Image
                        src="/img/service-details/single_service_slide_1.jpg"
                        alt="img"
                        style={{
                          width: "100%",
                          height: "auto",
                        }}
                        width={768}
                        height={447}
                      />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="slider-image">
                      <Image
                        src="/img/service-details/single_service_slide_2.jpg"
                        alt="img"
                        style={{
                          width: "100%",
                          height: "auto",
                        }}
                        width={768}
                        height={447}
                      />
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
              <div className="service-details_content">
                <h3 className="service-details_title">Type of Service</h3>
                <p className="service-details_text-2">{text3}</p>
                <br />
              </div>
              <div className="service-details_img">
                <Image
                  src="/img/service-details/courier_service.jpg"
                  alt="img"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                  width={768}
                  height={432}
                />
                <div className="pop-up-video">
                  {isClient && (
                    <ExperiaPopup
                      trigger={
                        <button className="video-play-btn mfp-iframe">
                          <i className="las la-play"></i>
                        </button>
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
              <div className="service-details_content">
                <h3 className="service-details_title">Conclusion</h3>
                <p className="service-details_text-2">{text4}</p>
                <br />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceDetails;
