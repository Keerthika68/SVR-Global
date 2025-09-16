"use client";
import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const HeaderOne = () => {
  return (
    <header className="hidden lg:grid grid-cols-2 bg-black text-white text-sm h-12 px-6">
      {/* Left: Contact Info */}
      <div className="flex h-full">
        <Link
          href="tel:+919876543210"
          className="flex items-center justify-start border-r border-l border-lightgray h-full px-6 hover:bg-white/10">
          <FaPhoneAlt className="mr-2 text-greeny" />
          <Image
    src="/image/phone.png"
    alt="Phone Number"
className="filter invert"

    width={130}
    height={24}
  />
        </Link>
        <Link
          href="mailto:sales@svrglobalsolutions.com"
          className="flex items-center justify-start border-r border-lightgray h-full px-6 hover:bg-white/10">
          <FaEnvelope className="mr-2 text-greeny" />
          <Image
    src="/image/email.png"
    alt="email"
className="filter invert"
    width={220}
    height={24}
  />
        </Link>
      </div>

      {/* Right: Social Icons */}
      <div className="flex justify-end h-full">
        <Link
          href="https://www.facebook.com/svrglobalsolutions/"
          target="_blank"
          aria-label="Facebook"
          className="flex items-center justify-center border-r border-l border-lightgray h-full px-6  hover:bg-greeny hover:text-black">
          <FaFacebookF />
        </Link>
        {/* <Link
          href="https://twitter.com"
          target="_blank"
          aria-label="Twitter"
          className="flex items-center justify-center border-r border-lightgray h-full px-6 hover:bg-greeny hover:text-black">
          <FaTwitter />
        </Link> */}
        {/* <Link
          href="https://instagram.com"
          target="_blank"
          aria-label="Instagram"
          className="flex items-center justify-center border-r border-lightgray h-full px-6 hover:bg-greeny hover:text-black">
          <FaInstagram />
        </Link> */}
        <Link
          href="https://in.linkedin.com/company/svr-global-solutions"
          target="_blank"
          aria-label="LinkedIn"
          className="flex items-center justify-center border-r border-lightgray h-full px-6 hover:bg-greeny hover:text-black">
          <FaLinkedinIn />
        </Link>
      </div>
    </header>
  );
};

export default HeaderOne;
