import React from "react";
import Image from "next/image";
import Link from "next/link";
import ImageSwiper from "./ImageSwipper";
import Arrow from "./arrow";
import RelatedWorks from "./relatedworks";
import Iconer from "./iconer";

// ✅ Reusable BlogDetails Component
const BlogDetails = ({
  imageSrc,
  imageAlt,
  category,
  date,
  mainContent,
  quote,
  quoteAuthor,
  title,
  additionalContent,
}) => {
  return (
    <main className="min-h-screen flex justify-center p-4 gap-50">
      <div className="w-full bg-gray-100 rounded-lg shadow-md overflow-hidden lg:order-2">
        {/* Image */}
        <div className="w-full">
          <Image
            src={imageSrc}
            width={616}
            height={352}
            alt={imageAlt}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col">
          <Link href="#" className="text-sm text-gray-600 mb-2 block">
            {category} • {date}
          </Link>

          <section className="mb-6">
            <p className="text-gray-700 leading-relaxed text-base">
              {mainContent}
            </p>
          </section>

          {/* Quote */}
          <blockquote className="bg-white rounded-md shadow-md border-l-4 border-gray-400 p-6 text-gray-700 relative italic font-medium mb-6">
            <p className="mb-4">{quote}</p>
            <footer className="text-black font-semibold not-italic">
              – {quoteAuthor}
            </footer>
          </blockquote>

          {/* Additional Info */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              {title}
            </h2>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {additionalContent}
            </p>
          </div>

          <div className="mt-4">
            <ImageSwiper />
          </div>

          <div className="mt-4">
            <Arrow />
          </div>

          <Iconer />
          <RelatedWorks />
        </div>
      </div>
    </main>
  );
};

// ✅ Example Usage Below
const BlogPage = () => {
  const blogData = {
    imageSrc: "/image/company.jpg",
    imageAlt: "Team collaboration",
    category: "Technology",
    date: "July 4, 2023",
    mainContent: (
      <>
        <strong>Internet of Things Expansion.</strong> The IoT continues to
        expand, connecting various devices and enabling data exchange between
        them. Smart homes, wearables, and industrial IoT applications are
        gaining popularity, leading to increased focus on data security and
        privacy. The deployment of 5G networks is ongoing, promising faster and
        more reliable internet connectivity.
      </>
    ),
    quote: `Blockchain is gaining traction beyond cryptocurrencies. It offers secure and transparent transactional systems and is being explored in various industries such as supply chain management, finance, and healthcare.`,
    quoteAuthor: "MICHAL SMART",
    title: "Latest Design Updated Daily",
    additionalContent: `Blockchain is gaining traction beyond cryptocurrencies, posing challenges and prompting organizations to invest. It offers secure and transparent transactional systems and is being explored in various industries like supply chain management, finance, and healthcare.`,
  };

  return <BlogDetails {...blogData} />;
};

export default BlogPage;
