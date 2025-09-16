"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const BlogCard = ({ blogs, currentPage }) => {
  const router = useRouter();
  const postsPerPage = 2;
  const totalPages = Math.ceil(blogs.length / postsPerPage);
  const sectionRef = useRef(null);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogs.slice(indexOfFirstPost, indexOfLastPost);

  useEffect(() => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentPage]);

  const handlePageChange = (pageNum) => {
    router.push(`/blog?page=${pageNum}`);
  };

  return (
    <div className="bg-white px-4">
      <section
        ref={sectionRef}
        className="max-w-screen-xl mx-auto flex flex-col gap-10">
        {currentPosts.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No blog posts available.
          </p>
        ) : (
          currentPosts.map((detail, index) => (
            <div
              key={detail.id || index}
              className="rounded-xl overflow-hidden shadow-md flex flex-col">
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={"/image/Blogcard1.jpg" || detail.featured_image}
                  alt={detail.title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="bg-gray-100 p-6 md:p-8">
                <p className="text-sm text-gray-500 mb-2">
                  {detail.category || "General"} ·{" "}
                  {new Date(
                    detail.date || detail.created_at
                  ).toLocaleDateString()}
                </p>
                <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                  {detail.title}
                </h2>
                <p className="text-gray-700 text-base mb-6">
                  {detail.description ||
                    (detail.content?.slice(0, 120) || "") + "..."}
                </p>
                <Link href={`/blog/${detail.slug || detail.id}`}>
                  <button className="px-6 py-3 font-bold bg-greeny hover:bg-black hover:text-white transition rounded-full">
                    Read More
                  </button>
                </Link>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-10 gap-2 flex-wrap">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 disabled:opacity-50">
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
            (num) => (
              <button
                key={num}
                onClick={() => handlePageChange(num)}
                className={`px-4 py-2 rounded-md ${
                  currentPage === num
                    ? "bg-black text-white font-bold"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}>
                {num}
              </button>
            )
          )}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 disabled:opacity-50">
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogCard;
