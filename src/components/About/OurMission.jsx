import React from "react";
import Image from "next/image";

const Mission = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Column: Vision Image */}
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-start">
            <div className="relative w-full max-w-md lg:max-w-none lg:mr-8">
              <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-[4/3] rounded-xl shadow-xl overflow-hidden z-0">
                <Image
                  src="/image/Missions.jpg"
                  alt="Vision illustration"
                  fill
                  className="object-cover rounded-xl"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column: Vision Text */}
          <div className="lg:w-1/2 w-full text-center lg:text-left">
            <h2 className="text-5xl w-full sm:text-4xl sm:w-[600px] md:w-[700px] font-extrabold leading-tight">
              Our Mission
            </h2>
            <div className="w-20 h-1 bg-greeny mb-6 mx-auto lg:mx-0"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-4 sm:px-0">
       Our Mission To empower organizations of all sizes with intelligent, scalable technology solutions that fuel innovation and growth. We are dedicated to transforming ideas into impactful digital experiences-leveraging AI, cloud, and full-stack expertise to solve real-world challenges and unlock new opportunities for our global clients. 
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Mission;
