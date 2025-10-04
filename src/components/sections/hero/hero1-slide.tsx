import React from "react";
import MainBtn from "@/components/shared/button/main-btn";
import Image from "next/image";
import Link from "next/link";

interface HeroSlideProps {
  slide: {
    title: string;
    description: string;
    background: string;
    icon: string;
    infoTitle: string;
    infoDesc: string;
  };
}

const Hero1Slide: React.FC<HeroSlideProps> = ({ slide }) => {
  return (
    <div
      className="single-slide-item"
      style={{ backgroundImage: `url(${slide.background})` }}
    >
      <div className="overlay-1"></div>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-7 col-lg-7">
            <div className="hero-area-content">
              <div className="section-title">
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
              </div>
              <MainBtn
                href="/services"
                text="Our Services"
                className="primary"
              />
            </div>
          </div>
          <div className="col-xl-5 col-lg-5 text-lg-end">
            <div className="info-content">
              <div className="info-content-icon">
                <Image src={slide.icon} alt="icon" width={64} height={64} />
              </div>
              <div className="info-title">
                <h5>{slide.infoTitle}</h5>
              </div>
              <div className="info-desc">
                <span>{slide.infoDesc}</span>
              </div>
              <Link href="/about">
                <i className="las la-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero1Slide;
