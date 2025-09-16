"use client";
import { useRouter } from "next/navigation";
import { MdArrowForwardIos } from "react-icons/md";

const Sidebar = ({ data = [], onSelect, selected }) => {
  const router = useRouter();

  const handleSelect = (item) => {
    if (onSelect) onSelect(item.slug);

    if (item?.webpage_type === "service") {
      router.push(`/services/${item.slug}`);
    } else if (item?.webpage_type === "blog") {
      router.push(`/blog/${item.slug}`);
    }
  };

  return (
    <aside className="bg-mediumgray rounded-xl shadow-sm p-4 space-y-4 w-full sticky top-24">
      {data.map((item) => {
        const isActive = item.slug === selected; 
        return (
          <button
            key={item.slug}
            onClick={() => handleSelect(item)}
            className={`flex items-center justify-between px-5 py-3 w-full rounded-lg text-base font-medium transition-all duration-200 border
              ${
                isActive
                  ? "bg-greeny text-black border-greeny shadow"
                  : "bg-white text-black border-transparent hover:bg-greeny/10 hover:shadow-md"
              }
            `}>
            <span className="text-start">{item.title}</span>
            <span className="text-lg">
              <MdArrowForwardIos />
            </span>
          </button>
        );
      })}
    </aside>
  );
};

export default Sidebar;
