import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FaArrowDown } from "react-icons/fa6";
import Page2 from './Page2'
import Page3 from './Page3'
import Page4 from './Page4'
import Page5 from "./Page5";
import Page6 from "./Page6";
import Page7 from "./Page7"

const Hero = () => {
  const splitTextToSpans = (text, className = "") => {
    return text.split("").map((char, index) => (
      <span key={index} className="inline-block overflow-hidden">
        <span
          className={`inline-block translate-y-[-100%] opacity-0 ${className}`}
        >
          {char}
        </span>
      </span>
    ));
  };

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".pagecontent2", {
      y: "0%",
      duration: 1.2,
    })
      .to(".logo", {
        y: "0%",
        duration:0.5,
        stagger: 0.12,
      })
      .to(".routing", {
        y: "0%",
duration:0.7,
        stagger: 0.12,
      });
    tl.to(".hero-char", {
      y: "0%",
      duration: 0.3,
      opacity: 1,
      delay: 0.3,
      stagger: 0.15,
    });
  }, []);

  return (
    <div>
      <div className="pageContent relative bg-zinc-100 w-full h-screen text-[#F6F6F6]">
        <div className="pagecontent2 absolute w-full h-screen bg-[#000000] translate-y-[-100%] ">
          {/* ✅ Sticky Transparent Navbar */}
          <nav className="px-12 py-6 pb-3 flex justify-between font-rheadline text-sm sticky top-0 z-50  ">
            <h1 className="logo ">The Growth Accelerator</h1>

            <div className="routing flex justify-between gap-40">
              <div className="routes flex gap-2">
                <h2> Home</h2>
                <h2>Work</h2>
                <h2>About</h2>
                <h2>Services</h2>
                <h2>Contact</h2>
              </div>
              <h2>Let's talk</h2>
            </div>
          </nav>

          {/* ✅ Hero Content just below navbar */}
          <div className="px-6 py-4 textdiv flex flex-col items-start gap-24 h-full">
            <div className="headline flex text-[26.4vw] text-center font-medium  leading-[0.6] h-[40%]">
              {splitTextToSpans("reuocce", "hero-char")}
            </div>

            <div className="px-6 py-6 flex justify-between items-center gap-[55vw] text-md">
              <div className="flex gap-30 leading-[1.3vw] text-[1.2vw] font-rejoy font-normal text-[#f9f9f9]">
                <h1>
                  Strategy, Design,
                  <br />
                  Performance.
                </h1>
                <h1>
                  Global Creative <br /> & Technology Agency.
                </h1>
              </div>
              <FaArrowDown className="text-zinc-200" />
            </div>
          </div>
        </div>
      </div>
      <Page2 />
      <Page3 />
      <Page4 />
      <Page5 />
      <Page6 />
      <Page7 />
      
    </div>
  );
};

export default Hero;
