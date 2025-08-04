import gsap from "gsap";
import React, { useRef } from "react";
import { FaPlay } from "react-icons/fa6";

const Videot = () => {
  const cursorRef = useRef(null);

  const handleMove = (e) => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      xPercent: -50,
      yPercent: -50,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleMouseEnter = () => {
    gsap.to(cursorRef.current, {
      scale: 1,
      duration: 0.3
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cursorRef.current, {
      scale: 0,
      duration: 0.3
    });
  };

  return (
    <div
      className="videoContent w-full h-screen relative flex justify-center items-center overflow-hidden"
      onMouseMove={handleMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cursorRef}
        className="cursor h-24 w-24 rounded-full top-0 left-0 absolute z-30  text-white flex items-center justify-center pointer-events-none"
        style={{
          willChange: "transform",
        }}
      >
        <h1 className="text-sm font-cmed flex justify-center items-center gap-1"><FaPlay/><h1>Play Reel</h1></h1>
      </div>

      <div className="absolute flex justify-center items-center z-10">
        <h1 className="showreel text-[4vw] text-white font-thin">
          Showreel
        </h1>
      </div>

      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        src="/src/assets/Z2BZfpbqstJ98kkB_RJ-HIGHLIGHT-Work-01.mp4"
      ></video>
    </div>
  );
};

export default Videot;
