import React from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";

const Page7 = () => {
  const images = [
    { src: "/images/c1.png", height: "55vh" },
    { src: "/images/c3.png", height: "50vh" },
    { src: "/images/c4.png", height: "68vh" },
    { src: "/images/c5.png", height: "50vh" },
    { src: "/images/c8.png", height: "63vh" },
    { src: "/images/c9.png", height: "40h" },
    { src: "/images/c6.png", height: "50vh" },
    { src: "/images/c7.png", height: "63vh" },
  ];

  const x = useMotionValue(0);

  useAnimationFrame((t, delta) => {
    const velocity = 0.1; // slower = lower
    x.set(x.get() - delta * velocity);
  });

  return (
    <div className="w-full h-[90vh] bg-white overflow-hidden flex items-center">
      <motion.div style={{ x }} className="flex gap-6 min-w-max">
        {[...images, ...images].map((item, index) => (
          <div
            key={index}
            className="min-w-[350px] overflow-hidden rounded-xl"
            style={{ height: item.height }}
          >
            <img
              src={item.src}
              alt={`img-${index}`}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Page7;
