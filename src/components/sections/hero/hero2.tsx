"use client";
import MainBtn from "@/components/shared/button/main-btn";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { HeroData } from "@/data/hero-seeds";
import Hero2Slide from "./hero2-slide";

function Hero2({}) {
	return (
		<Swiper
			className="homepage-slides"
			modules={[Navigation, Autoplay, EffectFade]}
			slidesPerView={1}
			navigation={{
				prevEl: ".banner-prev",
				nextEl: ".banner-next",
			}}
			autoplay={{
				delay: 5000,
				disableOnInteraction: false,
			}}
		loop={true}
		effect="fade"
		fadeEffect={{ crossFade: true }}
		speed={1000}
		>
			{HeroData.map((slide, i) => (
				<SwiperSlide key={i}>
					<Hero2Slide slide={slide} slideIndex={i} />
				</SwiperSlide>
			))}
			<div className="banner-prev ">
				<i className="las la-angle-left"></i>
			</div>
			<div className="banner-next">
				<i className="las la-angle-right"></i>
			</div>
		</Swiper>
	);
}

export default Hero2;
