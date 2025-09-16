// 'use client';

// export default function ScrollToTop() {
//   const handleClick = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   return (
//     <button
//       onClick={handleClick}
//       className=" fixed bottom-4 right-4 bg-greeny p-4 rounded-2xl shadow-lg transition-all duration-300 z-50 hover:text-white hover:bg-black cursor-pointer"
//       aria-label="Scroll to top"
//     >
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         className="h-6 w-6 mx-auto"
//         fill="none"
//         viewBox="0 0 24 24"
//         stroke="currentColor"
//       >
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
//       </svg>
//     </button>
//   );
// }



'use client';

import { useEffect, useState } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
   const [isMobile, setIsMobile] = useState(false);


  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 200); // Show button after 200px scroll
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleClick}
      // className={`fixed bottom-4 right-4 p-4 rounded-2xl shadow-lg z-50 transition-all duration-500 ease-in-out transform
      //   ${visible ? 'opacity-100 translate-y-0 float' : 'opacity-0 translate-y-4'}
      //   bg-greeny hover:text-white hover:bg-black cursor-pointer
      // `}
      //  
       style={{
        position: 'fixed',
        bottom: isMobile ? '70px' : '90px', // lower on mobile, higher on desktop
        right: isMobile ? '16px' : '24px',
        zIndex: 9999,
      }}
      className={`p-4 rounded-2xl shadow-lg transition-all duration-500 ease-in-out transform
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
        bg-greeny hover:text-white hover:bg-black cursor-pointer
      `}
      aria-label="Scroll to top"
    >
      {/* Upward Arrow Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 mx-auto animate-bounce"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
