"use client";
import Image from "next/image";

const steps = [
  { id: "01", title: "Strategic Research", icon: "/research.png" },
  { id: "02", title: "Solution Discovery", icon: "/discovery.png" },
  { id: "03", title: "Smart Content Creation", icon: "/content.png" },
  { id: "04", title: "Human-Centered Design", icon: "/design.png" },
  { id: "05", title: "Agile Development", icon: "/scrum.png" },
  { id: "06", title: "Performance Optimization", icon: "/operation.png" },
];

export default function WorkingProcessSection() {
  return (
    <section className="relative py-16 bg-white overflow-hidden">
      {/* Background faint text like Qodify */}
      <div className="hidden lg:block absolute w-full top-2/3 transform -translate-y-1/2 z-0 pointer-events-none select-none overflow-hidden">
        <div className="scroll-text-horizontal text-[10rem] font-bold text-black/5">
          SVR GLOBAL SOLUTIONS
        </div>
      </div>

      <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-2 max-w-7xl mx-auto gap-12 px-4">
        {/* Left content */}
        <div className="py-10">
          <p className="text-xs sm:text-sm bg-greeny text-black font-semibold mb-3 rounded-full px-4 py-2 w-fit uppercase tracking-wide">
            Our Working Process
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold text-black leading-snug mb-4">
            6-Step Agile Process for
            <br /> Fast, Flawless Delivery
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-6 max-w-prose">
            We turn ideas into impact through a structured process—blending
            strategy, creativity, and technology at every stage.
          </p>
          <button className="text-sm sm:text-base px-6 py-3 bg-greeny text-black font-semibold rounded-full hover:bg-black hover:text-white">
            Get free Consultation
          </button>
        </div>

        {/* Process steps */}
        <div className="bg-gray-100 px-6 py-9 rounded-lg relative">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-28 gap-x-6 relative">
    {steps.map((step, idx) => (
      <div key={idx} className="relative flex flex-col items-center text-center">
        {/* Step Icon with Number */}
        <div className="relative w-20 h-20 mb-3">
          <Image
            src={step.icon}
            alt={step.title}
            layout="fill"
            objectFit="contain"
          />
          <span className="absolute -top-2 -right-2 bg-greeny text-black font-bold text-[10px] sm:text-xs w-6 h-6 flex items-center justify-center rounded-full">
            {step.id}
          </span>
        </div>

        {/* Step Title */}
        <p className="font-semibold text-sm sm:text-base md:text-lg text-black">
          {step.title}
        </p>

        {/* Arrows between steps */}
        {idx < steps.length - 1 && (
          <>
            {(idx === 0 || idx === 2 || idx === 4) ? (
              // Straight right arrow (01→02, 03→04, 05→06)
              <div
                className="
                  hidden sm:block max-[474px]:hidden absolute
                  top-[20px] sm:top-[18px] md:top-[20px] lg:top-[2px] xl:top-[2px]
                  right-[-90px] sm:right-[-70px] md:right-[-90px] lg:right-[-110px] xl:right-[-130px]
                  w-[90px] sm:w-[120px] md:w-[180px] lg:w-[180px] xl:w-[250px]
                  h-[40px] sm:h-[50px] md:h-[70px] lg:h-[90px] xl:h-[110px]
                  z-10
                "
              >
                <Image
                  src="/image/A1.png"
                  alt="Arrow Right"
                  layout="fill"
                  objectFit="contain"
                  className="!bg-transparent"
                />
              </div>
            ) : (
              // Curved down-left arrow (02→03, 04→05)
              <div
                className="
                  hidden md:block absolute
                  top-[100px] md:top-[120px] lg:top-[120px] xl:top-[110px]
                  right-[100px] md:right-[200px] lg:right-[50px] xl:right-[80px]
                  w-[150px] md:w-[300px] lg:w-[350px] xl:w-[400px]
                  h-[60px] md:h-[80px] lg:h-[90px] xl:h-[100px]
                  z-10
                "
              >
                <Image
                  src="/image/A2.png"
                  alt="Arrow Down Left"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
            )}
          </>
        )}
      </div>
    ))}
  </div>
</div>

      </div>
    </section>
  );
}
