import gsap from 'gsap';
import React, { useRef, useState } from 'react';

const Page5 = () => {
  const cursorRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState('');

  // Move cursor
  const handleMouseMove = (e) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      xPercent: -50,
      yPercent: -50,
      ease: 'power2.out(1.7)',
      duration: 1.3,
    });
  };

  // Show cursor
  const handleMouseEnter = (videoPath) => {
    setVideoSrc(videoPath);
    gsap.to(cursorRef.current, {
      opacity: 1,
      scale: 1
    });
  };

  // Hide cursor
  const handleMouseLeave = () => {
    gsap.to(cursorRef.current, {
      opacity: 0,
      scale: 0,
    });
  };

  return (
   <>
    <div
      className="relative w-full flex flex-col lg:flex-row gap-5 pt-10 px-12"
      
    >
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none top-0 left-0 z-50 w-[44vh] h-[60vh] opacity-0 scale-90 flex flex-col items-center justify-center text-white"
      >
        <h1 className="text-center font-rejoy font-normal capitalize mb-2">
          case study revin
        </h1>
        <video
          autoPlay
          loop
          muted
          className="w-full h-full object-cover "
          src={videoSrc}
        />
      </div>

      {/* Section 1 */}
      <div
        className="relative w-full lg:w-1/2 aspect-[9/16] overflow-hidden cursor-pointer"
        onMouseEnter={() => handleMouseEnter('/src/assets/ring.mp4')}
        onMouseLeave={handleMouseLeave}
         onMouseMove={handleMouseMove}
      >
        <img
          src="/public/images/i4.avif"
          alt="Background 1"
          className="w-full h-auto object-contain"
        />
        {/* <h1 className="absolute bottom-14 left-1/2 transform -translate-x-1/2 z-20 text-white text-3xl font-cmed tracking-[0.6em]">
          REVIN
        </h1> */}
      </div>

      {/* Section 2 */}
      <div
        className="relative w-full lg:w-1/2 aspect-[9/16] overflow-hidden cursor-pointer"
        onMouseEnter={() => handleMouseEnter('/src/assets/car.mp4')}
        onMouseLeave={handleMouseLeave}
         onMouseMove={handleMouseMove}
      >
        <img
          src="/public/images/i3.avif"
          alt="Background 2"
          className="w-full h-auto object-contain"
        />
        {/* <h1 className="absolute bottom-14 left-1/2 transform -translate-x-1/2 z-20 text-white text-3xl font-cmed tracking-[0.6em]">
          REVIN
        </h1> */}
      </div>

     
    </div>
     <div className='w-full h-[20vh] bg-[#000000]'></div>
   </>
  );
};

export default Page5;
