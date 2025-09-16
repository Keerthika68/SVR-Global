"use client";

import Image from "next/image";
import  ImageSwiper from "@/components/ImageSwipper/page"

// const clients = [
//   {
//     logo: "/image/gat.png",
//     alt: "Client Logo 1",
//   },
//   {
//     logo: "/image/good.png",
//     alt: "Client Logo 2",
//   },
//   {
//     logo: "/image/class.png",
//     alt: "Client Logo 3",
//   },
//   {
//     logo: "/image/air.png",
//     alt: "Client Logo 4",
//   },
//   {
//     logo: "/image/rcc.png",
//     alt: "Client Logo 5",
//   },
// ];

export default function ClientsSection() {
  return (
    <section className="py-20 bg-gray-100 text-center">
      <div className="max-w-6xl mx-auto px-4">
        <span className="inline-block bg-greeny text-black font-semibold px-4 py-1 rounded-full mb-4">
          OUR CLIENTS
        </span>
        <h2 className="text-4xl font-bold text-gray-900 mb-12">
          We Have Had The Pleasure <br /> Of Working With Some Clients
        </h2>
        {/* <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-10 items-center justify-center">
          <ImageSwiper />
          {clients.map((client, index) => (
            <div key={index} className="flex items-center justify-center">
              <Image
                src={client.logo}
                alt={client.alt}
                width={160}
                height={100}
                className="object-contain hover:grayscale-0 grayscale transition duration-300 ease-in-out"
                unoptimized
                loading="lazy"
              />
            </div>
          ))}
        </div> */}
        <ImageSwiper />
      </div>
    </section>
  );
}
