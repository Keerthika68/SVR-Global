'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function LoginButton({ closeMobileMenu = () => {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close popup on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  if (pathname.startsWith('/auth')) return null;

  const handleLinkClick = () => {
    setIsOpen(false);
    closeMobileMenu();
  };

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-greeny text-black px-4 py-2 rounded-lg shadow hover:shadow-md transition-all flex items-center gap-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z"
            clipRule="evenodd"
          />
        </svg>
        <span className="hidden sm:inline">Login</span>
      </button>

      {/* Small Popup Top-Right */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-300 rounded-lg shadow-lg p-5 z-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Welcome to SVR</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-black text-xl"
            >
              &times;
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="/login"
              onClick={handleLinkClick}
              className="bg-greeny text-black py-2 px-4 rounded-md text-center hover:opacity-90 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              onClick={handleLinkClick}
              className="border border-greeny text-black py-2 px-4 rounded-md text-center hover:bg-gray-100 transition"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

