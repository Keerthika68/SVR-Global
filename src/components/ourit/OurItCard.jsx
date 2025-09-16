import React from "react";
import OurItCardDetails from "@/components/ourit/OurItCardDetails";
import Image from "next/image";
import SectionHeader from "../SectionHeader/SectionHeader";

const OurIT = () => {
  return (
    <>
      {/* Section Header */}
      <section className="flex items-center justify-center bg-white px-4 mt-20">
        <SectionHeader
          badgeText="Technologies"
          heading=""
          align="center"
        />
        </section>
        <div className="flex justify-center text-center">
        <h2 className="text-3xl font-extrabold mt-[-50px] md:text-4xl text-bold lg:w-[1000px] md:w-[600px]">Powering Innovation Through AI Technologies</h2>
        </div>

      {/* IT Card Details */}
      <section className="px-4 py-10">
        <OurItCardDetails />
      </section>

      {/* Image and Text Block */}
      <section className="w-full px-4 py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Responsive Image */}
          {/* <div className="w-full overflow-hidden rounded-lg">
            <Image
              className="w-full h-auto object-cover"
              src="/image/video.jpg"
              alt="video"
              width={1600}
              height={900}
              priority
            />
          </div> */}

          <div className="flex justify-center">
            <div className="text-center  px-4 md:px-8">
              <SectionHeader
                badgeText="We Build World-Class Digital Solutions "
                // heading="Our expert team combines creativity and technical precision to deliver scalable, AI-powered business solutions that drive measurable success"
                align="center"
              />
              <h2 className="text-3xl font-extrabold mt-[-50px] md:text-4xl text-bold lg:w-[1000px] md:w-[600px]">Our expert team combines creativity and technical precision to deliver scalable, AI-powered business solutions that drive measurable success.</h2>
              <button className="bg-greeny mt-10 hover:bg-black hover:text-white transition text-black font-bold py-3 px-6 rounded-full text-sm sm:text-base">
                Reach us Today
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Image Section */}
    </>
  );
};

export default OurIT;
