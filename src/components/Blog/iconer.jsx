import React from 'react';
import { FaFacebookF, FaTwitter, FaGooglePlusG, FaLinkedinIn } from 'react-icons/fa';
 
const Iconer = () => {
  return (
    <div className="w-full mt-8 px-4 sm:px-0">
      {/* Paragraph */}
      <p className="text-gray-700 text-base mb-4">
        Blockchain is gaining traction beyond cryptocurrencies. It offers secure and transparent transactional systems and is being explored in various industries like supply chain management, finance, and healthcare.
      </p>
 
      {/* Share + Tags Container */}
      <div className=" flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center px-4 py-4 ">
        {/* Share Section */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
          <span className="font-semibold text-gray-800 text-lg">Share:</span>
          <div className="flex gap-2 flex-wrap">
            <a href="#" className="bg-gray-100 p-2.5 rounded-md shadow hover:bg-greeny transition">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-gray-100 p-2.5 rounded-md shadow hover:bg-greeny transition">
              <FaTwitter />
            </a>
            <a href="#" className="bg-gray-100 p-2.5 rounded-md shadow hover:bg-greeny transition">
              <FaGooglePlusG />
            </a>
            <a href="#" className="bg-gray-100 p-2.5 rounded-md shadow hover:bg-greeny transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
 
        {/* Tags Section */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="font-semibold text-gray-800 text-lg">Tags:</span>
          <span className="bg-gray-100 px-4 py-2 rounded-md shadow text-gray-700 text-sm w-fit">
            Cloud-Computing
          </span>
        </div>
      </div>
    </div>
  );
};
 
export default Iconer;
 
655