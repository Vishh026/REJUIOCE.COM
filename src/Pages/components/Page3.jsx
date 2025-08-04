import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IoIosArrowRoundUp } from "react-icons/io";

gsap.registerPlugin(ScrollTrigger);

const Page3 = () => {
  // Split text into animatable spans
  const splitTextToSpans = (text, className = "") => {
    return text.split("").map((char, index) => {
      if (char === " ") {
        return <span key={index} className="inline-block w-[0.5ch]"></span>;
      }
      return (
        <span key={index} className="inline-block overflow-hidden">
          <span
            className={`inline-block translate-y-[100%] opacity-0 ${className}`}
          >
            {char}
          </span>
        </span>
      );
    });
  };

  useGSAP(() => {
    // Top Heading Timeline Animation
    // const tl1 = gsap.timeline({
    //   scrollTrigger: {
    //     trigger: ".p3",
    //     start: "top 80%",
    //     toggleActions: "play none none none",
    //   },
    // });

    // Bottom Section Timeline
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".p32",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

    tl2.to(".textRef2", {
      y: 0,
      opacity: 1,
      duration: 0.4,
      ease: "power4.out",
      stagger: 0.02,
    });

    tl2.to(
      ".text3",
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: "power4.out",
        stagger: 0.02,
      },
      "<"
    );
  }, []);

  return (
    <div className="w-full bg-black text-white">
      {/* Top Heading */}
      <div className="px-12 py-12">
        <h1 className="p3 text-[4.1vw] leading-[4.1vw]">
          <span className="block t1 pl-24">
            We turn founders’ visions into remarkable
          </span>
          <span className="block t2">
            brands by combining strategy, design, and
          </span>
          <span className="block t3">
            performance marketing, all under one roof. Explore
          </span>
          <span className="block t4">our services.</span>
        </h1>
      </div>

      <div className="w-full border-t border-[#333] my-8"></div>

      <div className="p32 px-12 flex gap-20 text-[#f2f2f2] flex-wrap lg:flex-nowrap">
        {/* Left Column */}
        <div className="text-[1.2rem] font-light w-full lg:w-[35%]">
          <p>{splitTextToSpans("Tomorrow’s brands, today.", "textRef2")}</p>
        </div>

        {/* Right Column */}
        <div className="w-[30%] text-[1.2rem] flex flex-col gap-6 leading-[1.2rem] mb-20">
          <p>
            {splitTextToSpans(
              "Since 2013, we have been recognized globally for helping founders build market-defining brands.",
              "text3"
            )}
          </p>
          <p>
            {splitTextToSpans(
              "We partner with five clients a year to give each one the focus and care they deserve.",
              "text3"
            )}
          </p>
          {/* <a
            href="#"
            className="tracking-tight hover:text-blue-500 underline inline-flex items-center gap-1"
          >
            {splitTextToSpans("Learn more", "text3")}
          </a> */}
          <div className="group relative inline-flex items-center gap-2 cursor-pointer">
            <span className="transition-all duration-300 transform group-hover:-translate-x-2 group-hover:opacity-0 opacity-100 rotate-320">
              {splitTextToSpans("→", "text3")}
               </span>

            {/* TEXT with underline */}
            <span className="relative text-white font-medium">
             {splitTextToSpans("Learn more", "text3")}
              {/* Underline animation */}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full ">
                {" "}
              </span>
            </span>

            {/* RIGHT ARROW on hover */}
            <span className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 rotate-320">
             {splitTextToSpans("→", "text3")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page3;
