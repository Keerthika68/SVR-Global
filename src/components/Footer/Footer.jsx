
"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaYoutube,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "Facebook",
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/svrglobalsolutions/",
  },
  // {
  //   name: "Instagram",
  //   icon: <FaInstagram />,
  //   url: "https://instagram.com",
  // },
  {
    name: "LinkedIn",
    icon: <FaLinkedinIn />,
    url: "https://in.linkedin.com/company/svr-global-solutions",
  },
  //  {
  //    name: "YouTube",
  //    icon: <FaYoutube />,
  //   url: "https://youtube.com",
  // },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/service" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact Us", href: "/contact" },
  { label: "Request a Quote", href: "/quote" },
];

const ourServices = [
  { label: "AI & Machine Learning Development", href: "/aiml" },
  { label: "Web & Mobile App Development", href: "/web-mobile" },
  { label: "Cloud & DevOps Solutions", href: "/cloud-devops" },
  { label: "Data Analytics & Business Intelligence", href: "/dataAnalytics" },
  { label: "API & System Integration", href: "/api" },
  { label: "MVP Development for Startups", href: "/startup" },
];

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-10 pb-4 ">
      {/* Top Section: Logo + Social */}
      <div className="border-b border-gray-800 pb-6">
        <div className="max-w-9xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-start md:items-center md:justify-between space-y-4 lg:space-y-0 gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 ">
            <Image
              src="/svr-logo.png"
              alt="SVRGlobal Solutions Logo"
              width={180}
              height={60}
              className="h-auto w-28 md:w-28 lg:w-36 object-contain"
              priority
            />
          </Link>
          {/* Social media */}
          <ul className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-white text-sm items-center ">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <Link
                  href={social.url}
                  target="_blank"
                  aria-label={social.name}
                  className="hover:text-greeny flex items-center gap-1 lg:gap-2 transition-colors"
                >
                  <span className="text-base">{social.icon}</span>
                  <span>{social.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Middle Section: Contact + Links */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
        {/* Contact Box */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Trusted by Forward-Thinking Businesses Across Asia, Australia & the
            Middle East
          </h2>
          <div className="flex flex-col lg:flex-row lg:gap-6">
            <Link
              href="tel:+919876543210"
              className="mb-2 gap-2 flex items-center hover:text-greeny"
            >
              <FaPhoneAlt className="text-greeny" />
                <Image
                  src="/image/phone.png"
                  alt="Phone Number"
              className="filter invert"
              
                  width={150}
                  height={30}
                />
            </Link>

            <Link
              href="mailto:info@svrglobalsolutions.com"
              className="mb-2 gap-2 flex items-center hover:text-greeny"
            >
              <FaEnvelope className="text-greeny" />
              <Image
                  src="/image/email.png"
                  alt="email"
              className="filter invert"
                  width={250}
                  height={30}
                />
            </Link>
          </div>
        </div>

        {/* Links Section */}
        <div>
          <div className="flex gap-50">
            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
              <div className="flex flex-col gap-2 text-sm">
                {quickLinks.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="hover:text-greeny"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Our Services</h3>
              <div className="flex flex-col gap-2 text-sm">
                {ourServices.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="hover:text-greeny"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-sm border-t border-lightgray pt-4">
        © 2025 SVR Global Solutions. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
