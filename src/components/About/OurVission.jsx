import React from "react";
import Image from "next/image";

const Vision = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Column: Vision Text */}
          <div className="lg:w-1/2 w-full text-center lg:text-left">
            <h2 className="text-5xl w-full sm:text-4xl sm:w-[600px] md:w-[700px] font-extrabold leading-tight">
            Our Vision 
            </h2>
            <div className="w-20 h-1 bg-greeny mb-6 mx-auto lg:mx-0"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-4 sm:px-0">
              We envision a world where technology seamlessly elevates human potential. Our goal is to enable every organization-from startups to enterprises-to harness the power of AI and modern IT, driving positive change and sustainable success. SVR Global Solutions aspires to be the catalyst for this transformation, delivering purpose-built, future-ready solutions that redefine what’s possible in the digital age.
            </p>
          </div>

          {/* Right Column: Vision Image */}
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-none lg:ml-8">
              <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-[4/3] rounded-xl shadow-xl overflow-hidden z-0">
                <Image
                  src="/image/visions.jpg"
                  alt="Vision illustration"
                  fill
                  className="object-cover rounded-xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
