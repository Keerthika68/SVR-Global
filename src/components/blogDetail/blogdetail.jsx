"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";

const BlogDetail = () => {
  const [blogDetail, setBlogDetail] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 2;
  const sectionRef = useRef(null);

  useEffect(() => {
    async function fetchBlogPosts() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/webpage/view/blog`
        );

        if (!res.ok) throw new Error("Failed to fetch blog posts");

        const data = await res.json();

        // Adjust this line if your API response is nested
        // e.g. setBlogDetail(data.posts || []);
        setBlogDetail(data || []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchBlogPosts();
  }, []);

  const totalPages = Math.ceil(blogDetail.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogDetail.slice(indexOfFirstPost, indexOfLastPost);

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        {/* You can replace this with a spinner */}
        Loading posts...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-20">
        Error loading posts: {error}
      </div>
    );
  }

  if (blogDetail.length === 0) {
    return <div className="text-center py-20">No posts found.</div>;
  }

  return (
    <div className="min-h-screen bg-white px-4">
      <section
        ref={sectionRef}
        className="max-w-screen-xl mx-auto flex flex-col gap-10"
      >
        {currentPosts.map((detail) => (
          <div
            key={detail.id}
            className="rounded-xl overflow-hidden shadow-md flex flex-col"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src={detail.imagesrc || "/image/Blogcard1.jpg"}
                alt={detail.title || "Blog image"}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                unoptimized={
                  !detail.imagesrc
                    ? false
                    : !detail.imagesrc.startsWith("/")
                }
                // optional: add loader if you want custom image loader
              />
            </div>

            <div className="bg-gray-100 p-6 md:p-8">
              {detail.para && (
                <p className="text-sm text-gray-500 mb-2">{detail.para}</p>
              )}
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                {detail.title}
              </h2>
              {detail.content && (
                <p className="text-gray-700 text-base mb-6">{detail.content}</p>
              )}
              <Link href={`/blog/${detail.id}`}>
                <button className="px-6 py-3 font-bold bg-lightgreen hover:bg-black hover:text-white transition rounded-full">
                  Read More
                </button>
              </Link>
            </div>
          </div>
        ))}

        {/* Pagination Controls */}
        <div className="flex justify-center gap-4 my-8">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            aria-disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-4 py-2">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            aria-disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;

