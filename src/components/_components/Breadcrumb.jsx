"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiFillHome } from "react-icons/ai";
import { HiChevronRight } from "react-icons/hi";

export default function Breadcrumb() {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);

  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = "/" + pathSegments.slice(0, index + 1).join("/");
    const label = segment
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

    return { href, label };
  });

  const pageTitle =
    breadcrumbs.length > 0 ? breadcrumbs[breadcrumbs.length - 1].label : "Home";

  return (
    <div className="relative h-[300px] w-full flex items-center justify-center">
      {/* Background image */}
      <img
        src="/breadcrumb.png"
        alt="Breadcrumb Background"
        className="absolute inset-0 object-cover w-full h-full"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 w-full max-w-7xl mx-auto">
        <h1 className="text-white text-4xl font-bold mb-4">{pageTitle}</h1>
        <nav className="flex justify-center items-center text-white text-sm space-x-2">
          <Link href="/" className="flex items-center hover:underline gap-1">
            <AiFillHome className="text-lg" />
            <span>Home</span>
          </Link>

          {breadcrumbs.map((crumb, idx) => (
            <div className="flex items-center gap-2" key={crumb.href}>
              <HiChevronRight className="text-white text-lg" />
              {idx === breadcrumbs.length - 1 ? (
                <span className="text-greeny font-medium">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="hover:underline">
                  {crumb.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
