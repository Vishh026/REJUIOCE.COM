import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export const useLenis = () => {
  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.1,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Optional: tell GSAP to update on scroll
    lenis.on("scroll", () => {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.update();
      }
    });

    return () => lenis.destroy();
  }, []);
};

export default useLenis;
