import gsap from "gsap";
import React, { useRef } from "react";

const Page4 = () => {
  const cursorRef = useRef(null);

  // Animate cursor to follow mouse
  const handleMove = (e) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      xPercent: -50,
      yPercent: -50,
       ease: 'power2.out(1.7)',
      duration: 1.3
    });
  };

  // Show cursor
  const handleMouseEnter = () => {
    gsap.to(cursorRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.2,
    });
  };

  // Hide cursor
  const handleMouseLeave = () => {
    gsap.to(cursorRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.2,
    });
  };

  return (
    <div className="w-full bg-black px-12 cursor-none relative">
    
      <div className="flex justify-between text-white text-[1.3rem] pt-40">
        <h1>Highlight</h1>
        <div className="group relative inline-flex items-center gap-2 cursor-pointer">
          <span className="transition-all duration-300 transform group-hover:-translate-x-2 group-hover:opacity-0 opacity-100">
            →
          </span>
          <span className="relative text-white">
            See The Work
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </span>
          <span className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
            →
          </span>
        </div>
      </div>

      
      <div className="flex flex-col gap-16 mt-2">
        {/* Section 1 */}
        <div
          className="relative w-full h-screen overflow-hidden cursor-pointer"
          onMouseMove={handleMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div ref={cursorRef} className="cursor h-[60vh] w-[44vh]  flex items-center justify-center absolute z-20 flex-col text-white"  style={{
            transform: 'translate(-50%, -50%)',
          }}>
            <h1 className="text-center font-rejoy font-normal capitalize">case study revin</h1>
           <video autoPlay loop muted className="h-full w-full object-cover" src="/src/assets/v1.mp4"></video>
        </div>
          <img
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
            src="/images/i1.avif"
            alt="Background"
          />
          <h1 className="absolute bottom-14 left-1/2 z-20 text-white text-normal font-cmed tracking-[0.6em]">
            REVIN
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Page4;
