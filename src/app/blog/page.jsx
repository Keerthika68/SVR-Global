"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import BlogCard from "../../components/blogCard/BlogCard";
import Breadcrumb from "@/components/_components/Breadcrumb";
import Sidebar from "@/components/sidebar/Sidebar";
import { getBlogs } from "@/lib/api";

const Page = () => {
  return (
    <Suspense
      fallback={<div className="text-center py-10">Loading blog page...</div>}>
      <PageContent />
    </Suspense>
  );
};

const PageContent = () => {
  const searchParams = useSearchParams();
  const currentPage = parseInt(searchParams.get("page")) || 1;
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      const data = await getBlogs(); // Optionally add pagination params
      setBlogs(data);
      setLoading(false);
    };
    fetchBlogs();
  }, [currentPage]);

  const handleSelectBlog = (slug) => {
    router.push(`/blog/${slug}`);
  };

  const selectedSlug = null; // you can set this based on blog details page later

  return (
    <main className="bg-white">
      <Breadcrumb />
      <div className="container max-w-screen-xl mx-auto px-4 md:px-6 py-10 flex flex-col-reverse lg:flex-row gap-10">
        {/* Sidebar with blog titles */}
        <aside className="w-full lg:w-1/4">
          <Sidebar
            data={blogs.map((b) => ({ ...b, webpage_type: "blog" }))}
            onSelect={handleSelectBlog}
            selected={selectedSlug}
          />
        </aside>

        {/* Blog Content */}
        <section className="w-full lg:w-3/4">
          {loading ? (
            <p className="text-center">Loading...</p>
          ) : (
            <BlogCard blogs={blogs} currentPage={currentPage} />
          )}
        </section>
      </div>
    </main>
  );
};

export default Page;
