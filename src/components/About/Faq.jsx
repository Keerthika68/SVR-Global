"use client";
 
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
 
const faqs = [
  {
    number: "01",
    title:" AI-First Business Transformation",
    content:
      "Deploy smart automation, predictive modeling, NLP, and computer vision to enhance operations, decision-making, and user experiences.",
  },
  {
    number: "02",
    title: "Agile & Transparent Delivery",
    content:
      "Sprint-based execution with ongoing demos and real-time visibility—ensuring you're always in control.",
  },
  {
    number: "03",
    title: "Tailored Enterprise Solutions",
    content:
      "We don’t do off-the-shelf. Every solution is custom-designed to fit your exact business goals and industry needs.",
  },
  {
    number: "04",
    title: "Cloud & DevOps Excellence",
    content:
      "Automate, scale, and secure your digital infrastructure with enterprise-grade DevOps and CI/CD best practices.",
  },
  {
    number: "05",
    title: "Regional Expertise, Global Reach",
    content:
      "With development teams in India and clients across 5+ countries, we offer time zone-aligned support and deep understanding of regional business dynamics.",
  },
  {
    number: "06",
    title: "Rapid AI-Driven MVP Development",
    content:
      "Validate your ideas fast. We help you launch robust MVPs that are built for real-world testing and quick iteration.",
  },
];
 
export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const refs = useRef([]);
 
  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };
 
  useEffect(() => {
    // Smooth height transition
    refs.current.forEach((el, i) => {
      if (el) {
        if (i === activeIndex) {
          el.style.maxHeight = el.scrollHeight + "px";
        } else {
          el.style.maxHeight = "0px";
        }
      }
    });
  }, [activeIndex]);
 
  return (
    <section className="w-full bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left section */}
        <div className="space-y-6">
          {/* <span className="inline-block px-4 py-1 rounded-md text-sm font-semibold bg-lime-400 text-black">
            OUR FAQ
          </span> */}
          <h2 className="text-4xl text-greeny font-bold leading-tight">
            Why Choose SVR Global Solutions?
          </h2>
          {/* <Link
            href="#"
            className="inline-block px-8 py-3 bg-greeny text-black font-semibold rounded-full hover:bg-white transition"
          >
            Read More
          </Link> */}
        </div>
 
        {/* Right Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={index}
                className={`border-b border-gray-700 pb-4 transition-colors ${
                  isActive ? "text-greeny" : "text-white"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left text-lg font-semibold focus:outline-none"
                >
                  <span>
                    <span className="mr-2">{faq.number}</span>
                    {faq.title}
                  </span>
                  <span className="text-2xl font-bold transition-transform duration-300">
                    {isActive ? "-" : "+"}
                  </span>
                </button>
 
                <div
                  ref={(el) => (refs.current[index] = el)}
                  className="max-h-0 overflow-hidden transition-all duration-500 ease-in-out mt-4 text-sm text-gray-300 leading-relaxed max-w-xl"
                >
                  {faq.content}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}