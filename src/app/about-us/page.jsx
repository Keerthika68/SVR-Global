import Image from "next/image";
import { FaLaptop, FaStar, FaCode, FaBullhorn, FaBook, FaLaptopCode, FaTv } from "react-icons/fa";
import Breadcrumb from "@/components/_components/Breadcrumb";
import Faq from "@/components/About/Faq";
import Ourclient from "@/components/About/Ourclient";
import OurVision from "@/components/About/OurVission";
import OurMission from "@/components/About/OurMission";
import React from "react";  
import Link from "next/link";


export const metadata = {
  title: "AI-Powered Digital Transformation Company | SVR Global Solutions",
  description:
    "SVR Global Solutions is a leading digital transformation company providing AI, cloud, and custom software development services across Australia, the Middle East, and Asia.",
  keywords:
    "AI solutions, machine learning, cloud computing, DevOps services, app development, digital transformation, software development, enterprise IT, MVP development, AI consulting, predictive analytics, business intelligence, scalable cloud solutions, agile development",
  robots: "index, follow",
  authors: [{ name: "SVR Global Solutions" }],
  viewport: "width=device-width, initial-scale=1.0",
  canonical: "https://www.svrglobalsolutions.com/about",
  openGraph: {
    title: "AI-Powered Digital Transformation Company | SVR Global Solutions",
    description:
      "SVR Global Solutions provides intelligent AI, cloud, and software solutions to help businesses across Australia, Asia, and the Middle East achieve digital success.",
    url: "https://www.svrglobalsolutions.com/about",
    images: [
      {
        url: "https://www.svrglobalsolutions.com/image/aboutus.jpg",
        alt: "About SVR Global Solutions",
      },
    ],
    siteName: "SVR Global Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Powered Digital Transformation Company | SVR Global Solutions",
    description:
      "AI-driven digital solutions for business growth. Cloud, DevOps, full-stack development, and custom enterprise applications.",
    images: ["https://www.svrglobalsolutions.com/image/aboutus.jpg"],
    site: "@svrglobalsolutions",
  },
};

export default function AboutPage() {
  const services = [
    {
      icon: <FaLaptop size={48} />,
      title: "Artificial Intelligence & Machine Learning",
      slug: "digital-marketing-slug"
    },
    {
      icon: <FaStar size={48} />,
      title: "Web & Mobile App Development",
      slug: "digital-marketing-slug"
    },
    {
      icon: <FaCode size={48} />,
      title: "Cloud Infrastructure & DevOps",
      slug: "digital-marketing-slug"
    },
    {
      icon: <FaBullhorn size={48} />,
      title: "Data Engineering & Business Intelligence",
      slug: "digital-marketing-slug"
    },
  ];

  const awards = [
    { award: "100+ Projects Successfully Delivered", icon: <FaBook className="text-greeny w-[50px] h-[80px]" /> },
    { award: "50+ AI/ML Models Deployed", icon: <FaLaptopCode className="text-greeny w-[50px] h-[80px]" /> },
    { award: "Clients Across 5 Continents", icon: <FaStar className="text-greeny w-[50px] h-[80px]" /> },
    { award: "1,200+ Development Days Logged", icon: <FaTv className="text-greeny w-[50px] h-[80px]" /> },
  ];

  return (
    <div>
      <Breadcrumb />

      <div className="flex flex-col xl:flex-row items-center gap-10 px-4 sm:px-8 xl:px-33 lg:px-16 py-12">
        <div className="relative w-full xl:w-[45%] h-[300px] sm:h-[600px] md:h-[700px] lg:h-[800px] xl:h-[700px] rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/image/aboutus.jpg"
            alt="Team Working"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="w-full xl:w-[60%] xl:mt-0 xl:pt-12">
          <span className="inline-block bg-greeny font-semibold text-sm px-4 py-2 rounded-xl mb-4">
            ABOUT COMPANY
          </span>

          <h1 className="text-4xl sm:text-4xl lg:text-3xl font-extrabold text-gray-900 leading-tight mb-6">
            Powering Ambitious Enterprises with AI-Driven Digital Transformation
          </h1>

          <p className="text-gray-700 text-md leading-relaxed">
            Serving forward-thinking organizations across Australia, the Middle East, and Asia, SVR Global Solutions delivers intelligent AI-powered software,
            scalable cloud infrastructure, and business-focused digital innovation to help you stay ahead in a rapidly evolving world.
          </p>

          <h1 className="text-4xl sm:text-4xl lg:text-3xl font-extrabold text-gray-900 leading-tight mt-10">
            About SVR Global Solutions
          </h1>

          <h2 className="text-2xl sm:text-3xl lg:text-3xl font-extrabold text-gray-900 leading-tight mt-6">
            Who We Are
          </h2>

          <p className="text-gray-700 text-md leading-relaxed mt-4">
            SVR Global Solutions is a strategic technology and AI services provider, delivering tailor-made digital solutions for mid-sized and enterprise-level
            businesses. From Dubai to Sydney and across Southeast Asia, we partner with ambitious companies to unlock their full potential through cutting-edge AI,
            cloud, and full-stack development.
            <br />
            <br />
            Whether you're optimizing your supply chain with predictive analytics or scaling your infrastructure with cloud-native systems, our mission is to deliver
            measurable impact, not just code.
          </p>
        </div>
      </div>

      <OurMission />
      <OurVision />
      <Faq />

      <div className="relative bg-black text-white min-h-screen overflow-hidden mb-5">
        <div className="relative flex flex-col items-center justify-center py-20 px-4 mt-5 sm:mt-2 text-center">
          <h1 className="text-greeny px-4 py-2 rounded-lg text-5xl w-full sm:text-4xl sm:w-[600px] md:w-[700px] font-extrabold leading-tight mb-4">
            Company Milestones
          </h1>
        </div>

        <div className="relative gap-10 z-10 grid mt-[-30px] sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 xl:mx-40 lg:ml-40 lg:mx-10 md:mx-10 sm:mx-45 mb-9">
          {awards.map((item) => (
            <div
              key={item.award}
              className="text-center rounded-full overflow-hidden w-[280px] h-[280px] mx-5 sm:w-70 sm:h-70 md:w-70 md:h-70 flex flex-col justify-center items-center border border-gray-800 shadow-xl"
            >
              {item.icon}
              <h4 className="text-2xl font-bold px-2 text-wrap">{item.award}</h4>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-gray-100 py-20 px-4">
        <div className="text-center mt-10">
          <span className="bg-greeny text-black px-4 py-2 rounded-lg text-md font-semibold">OUR SERVICE</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-5">We Offer A Wide Variety Of IT</h2>
          <h3 className="text-4xl md:text-5xl font-bold mt-3">Web Services</h3>
        </div>

        <div className="max-w-6xl lg:ml-4.5 mt-10 xl:mx-30 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 lg:grid-cols-2 xl:gap-35 lg:gap-5 md:gap-5 sm:gap-5 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md text-center xl:h-[350px] xl:w-[300px] lg:w-[450px] md:w-[350px] mr-2 transform transition duration-700 hover:-translate-y-4 hover:shadow-xl"
            >
              <div className="text-black mb-10 xl:mx-25 lg:mx-45 md:mx-30 sm:mx-65 mx-24">{service.icon}</div>
              <h4 className="text-xl font-bold mb-2">{service.title}</h4>
              <p className="text-gray-600 xl:w-60 lg:w-[400px] md:w-[300px]">{service.desc}</p>
              {/* Slug-based navigation */}
                          <Link href={`/services/${service.slug}`} passHref>
                            <button className="mt-6 w-10 h-10 rounded-full bg-greeny cursor-pointer text-lg font-bold hover:bg-black hover:text-white transition">
                              →
                            </button>
                          </Link>
            </div>
          ))}
        </div>
      </section>

      <Ourclient />
    </div>
  );
}
