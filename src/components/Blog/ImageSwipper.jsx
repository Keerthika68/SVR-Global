"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/autoplay";

const logos = [
  { src: "/image/2-9.jpg", alt: "1" },
  { src: "/image/2-9.jpg", alt: "2" },
  { src: "/image/2-9.jpg", alt: "3" },
  { src: "/image/2-9.jpg", alt: "4" },
  { src: "/image/2-9.jpg", alt: "5" },
  { src: "/image/2-9.jpg", alt: "6" },
];

const ImageSwiper = () => {
  return (
    <div className="w-full flex justify-center items-center py-8 px-4">
      <div className="w-full max-w-[728px]">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 2,
            },
          }}
        >
          {logos.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="flex justify-center">
                <div
                  className={`
                    rounded-xl overflow-hidden shadow-md 
                    mx-auto
                    md:mx-2
                    lg:mx-4
                    aspect-square
                    w-[221px] sm:w-[276px] md:w-[327px] lg:w-[319.5px] xl:w-[263px] 2xl:w-[376px]
                  `}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ImageSwiper;
