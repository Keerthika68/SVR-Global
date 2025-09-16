import { FaFacebook, } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import Contactform from "../Form/Contactform";
import Image from "next/image";

export default function ContactSection() {
  return (
    <div className="relative py-20 px-10 overflow-hidden max-w-7xl mx-auto">
      {/* Background image layer */}
      <div className="absolute inset-0 bg-[url('/logo/map-2.png')] bg-no-repeat bg-cover bg-center opacity-10 z-0" />

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Section */}
        <div className="max-w-xl space-y-6">
          <button className="bg-greeny text-black font-semibold px-4 py-2 rounded">
            HAVE A IDEA FOR YOUR BUSINESS
          </button>
          <h1 className="text-5xl font-bold leading-tight">
            Ready to Transform Your Business Ideas into Reality? 
          </h1>
          <p className="text-gray-600 text-lg">
            Partner with SVR Global Solutions to build everything from rapid MVPs to enterprise-scale AI applications. Our expert team delivers fast, efficient, and future-proof technology solutions tailored to your growth objectives.
          </p>
          <Image
              src="/image/ph.no.png"
              alt="Phone Number"
              width={200}
              height={24}
            />

          {/* Social Icons */}
          <div className="flex gap-4 pt-4">
            <a
              href="https://www.facebook.com/svrglobalsolutions/"
              className="bg-greeny w-14 h-14 flex items-center justify-center rounded-full text-black text-xl
               hover:text-white hover:bg-black">
              <FaFacebook />
            </a>
            <a
              href= "https://in.linkedin.com/company/svr-global-solutions"
              className="bg-greeny w-14 h-14 flex items-center justify-center rounded-full text-black text-xl
              hover:text-white hover:bg-black">
              <FaLinkedinIn />
            </a>
            {/* <a
              href="https://youtube.com"
              className="bg-greeny w-14 h-14 flex items-center justify-center rounded-full text-black text-xl hover:text-white hover:bg-black">
              <FaYoutube />
            </a> */}
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-full md:p-10">
          <Contactform />
        </div>
      </div>
    </div>
  );
}
