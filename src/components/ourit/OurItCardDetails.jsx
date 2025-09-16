"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const OurItCardDetails = () => {
  // const router = useRouter(); // ✅ initialize router

  const blogPosts = [
    {
      imageSrc: "/image/machine.png",
      title: "Machine Learning (ML)",
      paragraph:
        "Trains algorithms to identify patterns and make predictions from data.",
      slug: "digital-marketing-slug",
    },
    {
      imageSrc: "/image/nlp.png",
      title: "Natural Language Processing (NLP)",
      paragraph:
        "Enables machines to understand, interpret, and respond to human language.",
      slug: "digital-marketing-slug",
    },
    {
      imageSrc: "/image/vision.png",
      title: "Computer Vision",
      paragraph:
        "Empowers systems to recognize and process visual data like images and videos.",
      slug: "digital-marketing-slug",
    },
  ];

  const handleClick = () => {
    // router.push("/service"); // ✅ navigate to contact page
  };

  return (
    <section className="px-4 py-12 mx-auto max-w-screen-xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, index) => (
          <div
            key={index}
            className="bg-gray-100 rounded-xl shadow-md flex flex-col items-center text-center p-6 transition-all duration-300 hover:shadow-lg"
          >
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 mb-6">
              <Image
                src={post.imageSrc}
                alt={post.title}
                fill
                className="object-contain"
              />
            </div>

            <h2 className="text-xl font-semibold text-black mb-4">
              {post.title}
            </h2>

            <hr className="w-16 border-t-2 border-greeny mb-4" />

            <p className="text-gray-600 text-sm px-2">{post.paragraph}</p>

            {/* Slug-based navigation */}
            <Link href={`/services/${post.slug}`} passHref>
              <button className="mt-6 w-10 h-10 rounded-full bg-greeny cursor-pointer text-lg font-bold hover:bg-black hover:text-white transition">
                →
              </button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurItCardDetails;
