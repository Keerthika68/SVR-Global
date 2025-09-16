"use client";
import React, { useState } from "react";
import Image from "next/image";
import { FaCheck } from "react-icons/fa";
import SectionHeader from "../SectionHeader/SectionHeader";

const services = [
  {
    number: "01",
    title: "AI & Machine Learning Solutions",
    description: "Transform data into strategic decisions.",
    features: [
      "Automate repetitive tasks and cut operational costs",
      "Gain predictive insights with custom ML models",
      "Deploy AI chatbots, image recognition, NLP, and recommendation engines",
    ],
    image: "/services/ss1.jpg",
  },
  {
    number: "02",
    title: "Custom Web & Mobile App Development",
    description: "Your vision, our expertise.",
    features: [
      "Build scalable, high-performance applications",
      "Ensure cross-platform compatibility and intuitive UI/UX",
      "Leverage React, Flutter, Node.js, Laravel, and more",
    ],
    image: "/services/ss2.jpg",
  },
  {
    number: "03",
    title: "Cloud Services & DevOps Automation",
    description: "Scale confidently with cloud-native infrastructure.",
    features: [
      "Migrate, optimize, and manage on AWS, Azure, GCP",
      "Implement CI/CD pipelines for faster releases",
      "Enhance scalability, security, and performance",
    ],
    image: "/services/ss1.jpg",
  },
  {
    number: "04",
    title: "Data Analytics & Business Intelligence",
    description: "Drive decisions with real-time insights.",
    features: [
      "Create interactive dashboards and KPI tracking",
      "Optimize operations with real-time analytics",
      "Implement ETL pipelines, data lakes, Power BI, Tableau",
    ],
    image: "/services/ss2.jpg",
  },
  {
    number: "05",
    title: "API Development & System Integration",
    description: "Unify your digital ecosystem.",
    features: [
      "Build secure, scalable APIs for seamless system communication",
      "Integrate CRMs, ERPs, payment gateways, and business tools",
      "Ensure automated workflows and operational efficiency",
    ],
    image: "/services/ss1.jpg",
  },
  {
    number: "06",
    title: "MVP Development for Startups",
    description: "Turn ideas into market-ready products—fast.",
    features: [
      "Validate concepts quickly with focused MVPs",
      "Get end-to-end support from design to deployment",
      "Accelerate time-to-market and attract investors",
    ],
    image: "/services/ss2.jpg",
  },
];

export default function ServiceSection() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [visibleCount, setVisibleCount] = useState(3);

  // Toggle expand/collapse of individual service features
  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  // Show next service (one by one) on "Show More"
  const handleShowMore = () => {
    if (visibleCount < services.length) {
      setVisibleCount(visibleCount + 1);
      setExpandedIndex(null); // Close any open expanded service on showing more
    }
  };

  // Reset to default 3 services and collapse all
  const handleShowLess = () => {
    setVisibleCount(3);
    setExpandedIndex(null);
  };

  const visibleServices = services.slice(0, visibleCount);

  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHeader
          badgeText="Accelerate Business Growth with Our Services"
          align="center"
        />

        <div className="space-y-12">
          <div className="justify-center text-center flex">
            <h3 className="font-extrabold mt-[-50px] md:text-2xl text-bold lg:w-[900px] md:w-[600px]">
              We deliver digital transformation that goes beyond code. Our tailored
              solutions help businesses in the Middle East, Asia, and Australia
              scale rapidly, optimize performance, and lead in the digital economy.
            </h3>
          </div>

          {visibleServices.map((service, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={index}
                className={`group flex flex-col md:flex-row md:items-start gap-4 py-6 rounded-lg border-b border-gray-700 transition-all duration-700 ease-in-out ${
                  isExpanded ? "md:py-10" : "md:py-6"
                }`}
                style={{
                  // Animate height and fade for smooth showing/hiding features & image
                  overflow: "hidden",
                }}
              >
                {/* Number */}
                <div className="w-full md:w-[4%] text-2xl font-bold">
                  {service.number}
                </div>

                {/* Title */}
                <div className="w-full md:w-[16%] text-2xl  lg:text-2xl font-bold">
                  {service.title}
                </div>

                {/* Description + Features */}
                <div className="w-full ml-9 md:w-[45%]">
                  <p className="mb-3 text-xl">{service.description}</p>

                  <ul
                    className={`space-y-1 text-sm transition-all duration-700 ease-in-out ${
                      isExpanded ? "opacity-100 max-h-96" : "opacity-0 max-h-0"
                    }`}
                    style={{ overflow: "hidden" }}
                  >
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-lg gap-2">
                        <FaCheck className="text-greeny-400 mt-1" /> {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Image */}
                <div
                  className={`hidden md:flex md:w-[20%] relative transition-all duration-700 ease-in-out transform ${
                    isExpanded ? "opacity-100 max-h-[400px] translate-y-6" : "opacity-0 max-h-0 translate-y-0"
                  }`}
                  style={{ overflow: "hidden" }}
                >
                  <div className="w-full aspect-[100/110] relative">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="rounded-md shadow object-cover"
                    />
                    {/* <div className="absolute bottom-9  w-50 h-14 bg-greeny rotate-[-25deg] rounded-xl shadow-lg z-10"></div> */}
                  </div>
                  
                </div>

                {/* Read More / Less Button */}
                <div className="w-full md:w-[15%] flex justify-center items-center md:justify-end">
                  <button
                    onClick={() => toggleExpand(index)}
                    className="flex items-center gap-2 bg-white hover:bg-greeny text-black text-sm md:text-md font-semibold px-3 py-3 rounded-full transition"
                  >
                   {isExpanded ? (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                     <path fillRule="evenodd" d="M14.77 12.79a.75.75 0 01-1.06-.02L10 9.06l-3.71 3.71a.75.75 0 11-1.06-1.06l4.24-4.24a.75.75 0 011.06 0l4.24 4.24a.75.75 0 01-.02 1.08z" clipRule="evenodd" />
                     </svg>
                    ) : (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                     <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
                     </svg>
                    )}
                  </button>
                </div>
              </div>
            );
          })}

          {/* Show More / Show Less button */}
          <div className="flex justify-center  pt-6">
            {visibleCount < services.length ? (
              <button
                onClick={handleShowMore}
                className="bg-greeny font-bold text-black hover:text-black hover:bg-white transition  py-3 px-6 rounded-full text-sm sm:text-base"
              >
                Show More
              </button>
            ) : (
              <button
                onClick={handleShowLess}
                className="bg-white text-black hover:bg-greeny hover:text-white transition font-bold py-3 px-6 rounded-full text-sm sm:text-base"
              >
                Show Less
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
