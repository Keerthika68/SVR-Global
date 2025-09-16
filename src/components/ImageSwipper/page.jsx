"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/autoplay";

const logos = [
    { src: "/image/just.png", alt: "Tinder Logo" },
    { src: "/image/good.png", alt: "Tinder Logo" },
    { src: "/image/rcc.png", alt: "Tinder Logo" },
    { src: "/image/gat.png", alt: "Tinder Logo" },
    { src: "/image/tele.png", alt: "Tinder Logo" },
    { src: "/image/bby.png", alt: "Tinder Logo" },
    { src: "/image/arulmigu.png", alt: "Tinder Logo" },
    { src: "/image/air.png", alt: "Tinder Logo" },
];

const ImageSwiper = ({ images = [] }) => {
    // If no images are provided, use sample images
    const displayImages = images.length > 0 ? images : logos;

    return (
        <Swiper
            modules={[Autoplay]}
            spaceBetween={50}
            slidesPerView={2}
            loop={true}
            autoplay={{
                delay: 1500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            }}
            breakpoints={{
                640: {
                    slidesPerView: 3,
                    spaceBetween: 40,
                },
                768: {
                    slidesPerView: 4,
                    spaceBetween: 50,
                },
                1024: {
                    slidesPerView: 5,
                    spaceBetween: 60,
                },
            }}
        >
            {displayImages.map((img, index) => (
                <SwiperSlide key={index} className="flex items-center justify-center">
                    <div className="relative w-50 h-50 duration-300">
                        <Image
                            src={img.src}
                            alt={img.alt}
                            layout="fill"
                            objectFit="contain"
                        />
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

// Create a page component that uses ImageSwiper
const ImageSwiperPage = () => {
    return (
        <div className="container mx-auto py-8">
            <ImageSwiper />
        </div>
    );
};

export default ImageSwiperPage;
