"use client";
import { useEffect, useState, useMemo, useCallback } from "react";
import { FaBars } from "react-icons/fa";
import HeaderOne from "./Headerone";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getAllServices } from "@/lib/api";
import LoginButton from '../Auth/LoginButton';



export default function Header() {
  const pathname = usePathname();

  const [services, setServices] = useState([]);
  const [showTop, setShowTop] = useState(true);
  const [isSticky, setIsSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scroll, setScroll] = useState(false);

  // Debounced scroll handling
  useEffect(() => {
    let timeoutId = null;

    const handleScroll = () => {
      if (timeoutId) return;
      timeoutId = window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const halfScreen = window.innerHeight / 2;

        setScroll(scrollTop > 50);
        setShowTop(scrollTop < 50);
        setIsSticky(scrollTop > halfScreen);

        timeoutId = null;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) cancelAnimationFrame(timeoutId);
    };
  }, []);

  // Safe async fetch with cleanup
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const result = await getAllServices();
        if (isMounted) setServices(result);
      } catch (err) {
        console.error("Error fetching services:", err);
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Memoized menu items
  const menuItems = useMemo(
    () => [
      { label: "Home", href: "/" },
      {
        label: "Services",
        children: services.map((service) => ({
          label: service.title,
          href: `/services/${service.slug}`,
        })),
      },
      { label: "Blog", href: "/blog" },
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact" },
    ],
    [services]
  );

  // Memoized route match
  const isActive = useCallback((href) => pathname === href, [pathname]);

  const renderDropdown = (items, className = "") => (
    <div
      className={`bg-white shadow-md mt-2 rounded-md py-2 w-40 z-50 ${className}`}>
      {items.map((item) => (
        <Link
          key={`${item.label}-${item.href}`}
          href={item.href}
          className={`block px-4 py-2 text-sm  hover:bg-greeny ${
            isActive(item.href) ? "bg-greeny" : ""
          }`}>
          {item.label}
        </Link>
      ))}
    </div>
  );

  return (
    <header className="w-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] relative z-50">
      {showTop && <HeaderOne />}
      <div
        className={`w-full mx-auto bg-white px-4 md:px-6 py-2 transition-transform duration-[2000ms] ease-in-out transform ${
          isSticky
            ? "fixed top-0 left-0 shadow-md translate-y-0 opacity-100"
            : scroll
            ? "-translate-y-full opacity-0"
            : ""
        }`}>
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/svr-logo.png"
              alt="SVRGlobal Solutions Logo"
              width={180}
              height={60}
              className="h-auto w-28 md:w-28 lg:w-36 object-contain"
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6 text-xl relative">
            {menuItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}>
                  <button className="hover:text-greeny flex items-center gap-1">
                    {item.label} ▾
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0">
                      {renderDropdown(item.children)}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  // className={`hover:text-greeny ${
                  //   isActive(item.href) ? "text-Greeny" : ""
                  // }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
             <div className="hidden md:block">
              <LoginButton />
            </div>
           <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="bg-greeny p-2 md:hidden">
              <FaBars className="text-xl" />
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 py-3 space-y-2 bg-white shadow">
          {menuItems.map((item) =>
            item.children ? (
              <details key={item.label} className="group">
                <summary className="cursor-pointer list-none text-gray-800 flex justify-between items-center">
                  <span>{item.label}</span>
                  <span className="group-open:rotate-180 transition-transform">
                    ▾
                  </span>
                </summary>
                <div className="pl-4 pt-2">
                  {item.children.map((child) => (
                    <Link
                      key={`${child.label}-${child.href}`}
                      href={child.href}
                      className={`block py-1 text-sm ${
                        isActive(child.href) ? "bg-greeny" : ""
                      }`}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`block text-gray-800 ${
                  isActive(item.href) ? "bg-greeny" : ""
                }`}>
                {item.label}
              </Link>
            )
          )}

                {/* Mobile Login Button */}
          <div className="pt-2">
            <LoginButton closeMobileMenu={() => setMenuOpen(false)}   />
          </div>
        </div>
      )}

      
    </header>
  );
}
