// import React from "react";
// import Blogcard from "../../../components/Blog/Blogcard";
// import Breadcrumb from "../../../components/_components/Breadcrumb";
// import Sidebar from "../../../components/sidebar/Sidebar";

// const page = () => {
//   return (
//     <main className="bg-white">
//       <Breadcrumb />

//       <div className="container max-w-screen-xl mx-auto px-4 md:px-6 py-10 flex flex-col-reverse lg:flex-row gap-10">
//         {/* Sidebar */}
//         <aside className="w-full lg:w-1/4">
//           <Sidebar />
//         </aside>

//         {/* Blog Content */}
//         <section className="w-full lg:w-3/4">
//           <Blogcard />
//         </section>
//       </div>
//     </main>
//   );
// };

// export default page;

import React from "react";
import BlogDetails from "../../../components/Blog/BlogDetails";
import Breadcrumb from "../../../components/_components/Breadcrumb";
import Sidebar from "../../../components/sidebar/Sidebar";
import { getBlogs,getBlogBySlug } from "@/lib/api";

const Page = () => {
  return (
    <main className="bg-white min-h-screen">
      <Breadcrumb />

      <div className="container max-w-screen-xl mx-auto px-4 md:px-6 py-10 flex flex-col-reverse lg:flex-row gap-10">
        {/* Sidebar */}
        <aside className="w-full lg:w-1/4">
          <Sidebar />
        </aside>

        {/* Blog Content */}
        <section className="w-full lg:w-3/4">
          <BlogDetails />
        </section>
      </div>
    </main>
  );
};

export default Page;
