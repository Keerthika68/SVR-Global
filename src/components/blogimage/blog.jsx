"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const BlogImage = () => {
  const router = useRouter();

  const images = [
    {
      src: "/image/folder1.jpg",
      title: "Product Innovation",
      tag: "Business",
      slug: "vintage-one-slug",
    },
    {
      src: "/image/folder2.jpg",
      title: "IT Consulting",
      tag: "Technology",
      slug: "vintage-two-slug",
    },
    {
      src: "/image/folder3.jpg",
      title: "Problem Solutions",
      tag: "Business",
      slug: "vintage-three-slug",
    },
  ];

  const handleRedirect = (slug) => {
    router.push(`/blog/${slug}`);
  };

  return (
    <section className="w-full px-4 py-10">
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        dir="ltr"
        className="w-full max-w-7xl mx-auto"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              onClick={() => handleRedirect(img.slug)}
              className="relative group w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg cursor-pointer"
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition duration-500 text-white space-y-2">
                <h3 className="bg-white text-black text-lg font-semibold px-3 py-1 rounded-md shadow">
                  {img.title}
                </h3>
                <span className="bg-greeny text-black px-4 py-1 text-xs font-bold rounded-md">
                  {img.tag}
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default BlogImage;
