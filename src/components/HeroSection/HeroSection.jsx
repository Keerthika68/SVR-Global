"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRef, useState } from "react";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const heroSlides = [
  {
    heading: "Empowering Digital Transformation",
    subheading: "TECHNOLOGY & IT SOLUTIONS",
    content:
      "Leverage our expertise in ERP, mobile app development, and software solutions to drive innovation and efficiency across your business operations.",
    image: "/h2.jpg",
  },
  {
    heading: "AI-Driven Business Solutions",
    subheading: "TECHNOLOGY & IT SOLUTIONS",
    content:
      "Integrate cutting-edge AI technologies into your workflows to enhance decision-making, automate processes, and gain a competitive edge in your industry.",
    image: "/h3.jpg",
  },
  {
    heading: "Simplifying Enterprise Solutions",
    subheading: "TECHNOLOGY & IT SOLUTIONS",
    content:
      "We build scalable, secure, and intelligent enterprise software that simplifies complex business processes and accelerates growth",
    image: "/3-9.jpg",
  },
];

export default function HeroSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full overflow-hidden bg-mediumgray">
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        loop
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        pagination={{
          clickable: true,
          el: ".swiper-pagination",
        }}
        onInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
          swiper.navigation.init();
          swiper.navigation.update();
        }}
        className="w-full h-full">
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index} className="w-full h-full">
            <div className="flex flex-col items-center text-center xs:flex-row xs:text-left xs:items-center justify-between max-w-7xl mx-auto px-4 py-16 md:py-24 gap-10 lg:gap-0">
              {index === activeIndex ? (
                <>
                  {/* Text Animation */}
                  <motion.div
                    key={`text-${index}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 2 }}
                    className="w-full xs:w-1/2">
                    <span className="text-xs font-semibold tracking-wide px-4 py-2 rounded-full bg-greeny text-black inline-block mb-4">
                      {slide.subheading}
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:9xl font-bold text-black mb-4">
                      {slide.heading}
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base mb-6 max-w-lg mx-auto xs:mx-0 hidden md:block">
                      {slide.content}
                    </p>
                    <button className="bg-greeny text-black font-bold px-6 py-3 rounded-full">
                      Start Your Free Consultation
                    </button>
                  </motion.div>

                  {/* Image Animation */}
                  <motion.div
                    key={`image-${index}`}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 2 }}
                    className="w-[50%] xs:w-1/2 flex justify-center">
                    <Image
                      src={slide.image}
                      alt={slide.heading}
                      width={600}
                      height={400}
                      className="rounded-xl w-full max-w-[400px] h-auto object-cover"
                    />
                  </motion.div>
                </>
              ) : (
                // Render static content to avoid animation during transition
                <>
                  <div className="w-full xs:w-1/2 opacity-0">
                    <span className="text-xs font-semibold tracking-wide px-4 py-2 rounded-full bg-greeny text-black inline-block mb-4">
                      {slide.subheading}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">
                      {slide.heading}
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base mb-6 max-w-lg mx-auto xs:mx-0 hidden md:block">
                      {slide.content}
                    </p>
                    <button className="bg-greeny text-black font-bold px-6 py-3 rounded-full">
                      Read more
                    </button>
                  </div>
                  <div className="w-[50%] xs:w-1/2 flex justify-center opacity-0">
                    <Image
                      src={slide.image}
                      alt={slide.heading}
                      width={600}
                      height={400}
                      className="rounded-xl w-full max-w-[400px] h-auto object-cover"
                    />
                  </div>
                </>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Arrows */}
      <div className="hidden xl:flex justify-between absolute top-1/2 left-0 right-0 px-6 z-10">
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="bg-gray-300 text-white p-2 rounded-full shadow">
          <FaArrowLeft />
        </button>
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="bg-gray-300 text-white p-2 rounded-full shadow">
          <FaArrowRight />
        </button>
      </div>

      {/* Pagination */}
      <div className="2xl:hidden swiper-pagination !bottom-4 !relative text-center text-greeny" />
    </section>
  );
}
