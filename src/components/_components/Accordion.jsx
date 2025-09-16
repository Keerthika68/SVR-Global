"use client";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const Accordion = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full space-y-4">
      {data.map((item, index) => {
        const isOpen = index === activeIndex;
        return (
          <div key={item.id} className="rounded-xl overflow-hidden">
            {/* Header */}
            <button
              onClick={() => toggleIndex(index)}
              className={`flex justify-between items-center w-full px-6 py-4 font-semibold text-left transition-all duration-500 ${
                isOpen ? "bg-black text-white" : "bg-mediumgray text-black"
              }`}>
              <span className="flex items-center gap-2 text-base md:text-lg">
                <span className="font-bold">0{item.id}</span>
                {item.title}
              </span>
              {isOpen ? <FaMinus /> : <FaPlus />}
            </button>

            {/* Content */}
            {isOpen && (
              <div className="bg-white px-6 py-4  text-sm md:text-base border border-t-0 border-mediumgray">
                {item.description}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
