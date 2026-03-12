"use client";
import { motion } from "framer-motion";

export default function Hero() {
  const scrollToSpinner = () => {
    const element = document.getElementById("spinner");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  return (
    <section className="relative min-h-screen w-full bg-[#fcf9f3] flex flex-col items-center justify-center overflow-hidden">
      {/* Top left card - visible on all screens */}
      <FloatingCard
        img="https://i.pinimg.com/originals/46/06/25/460625e5ac09c459b1d6a8469728e58e.gif"
        className="top-8 left-2 md:top-20 md:left-[15%] rotate-[-10deg]"
        delay={0.2}
      />
      {/* Top right card - visible on all screens */}
      <FloatingCard
        img="https://i.pinimg.com/control1/736x/c3/78/9d/c3789ded9eaecc079e00a61967980021.jpg"
        className="top-4 right-2 md:top-32 md:right-[12%] rotate-12"
        delay={0.4}
      />
      {/* Bottom left card - hidden on mobile */}
      <FloatingCard
        img="https://i.pinimg.com/736x/cc/ee/96/ccee969f87fa8e506fd5a03d0a9c2c26.jpg"
        className=" left-2 md:block bottom-20 md:left-[25%] rotate-[5deg]"
        delay={0.6}
      />
      {/* Bottom right card - repositioned on mobile */}
      <FloatingCard
        img="https://i.pinimg.com/736x/8a/76/1a/8a761ad7c102afb6e312208eb1232872.jpg"
        className="bottom-28 right-2 md:bottom-32 md:right-[18%] rotate-[-8deg]"
        delay={0.8}
      />

      {/* Main Text Content */}
      <div className="text-center z-10 max-w-4xl px-4">
        <motion.h1
          className="font-slackey italic text-[50px] sm:text-[70px] md:text-[90px] lg:text-[120px] leading-[0.85] text-[#1a2b56] mb-4 md:mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Tv na & <br /> yum ey kor ban
        </motion.h1>

        <motion.p className="text-gray-700 text-lg mb-10">
          A fun and simple decision maker to playfully navigate life&apos;s
          choices.
        </motion.p>

        {/* 2. UPDATE THE BUTTON HERE */}
        <motion.button
          onClick={scrollToSpinner} // Changed from <a> tag to onClick
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#091f5b] text-white px-10 py-4 rounded-full font-medium text-lg flex items-center gap-3 mx-auto shadow-xl cursor-pointer"
        >
          Let&apos;s play!
        </motion.button>
      </div>

      {/* 3. ADD THE BOUNCING ARROW HERE */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          y: [0, 12, 0],
        }}
        transition={{
          opacity: { delay: 1.5 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={scrollToSpinner} // making the arrow clickable too
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
          Scroll
        </span>
        <div className="w-px h-12 bg-linear-to-b from-gray-400 to-transparent" />
      </motion.div>
    </section>
  );
}

function FloatingCard({
  img,
  className,
  delay,
}: {
  img: string;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{
        opacity: 1,
        y: [0, -15, 0], // The "Floating" loop
      }}
      transition={{
        opacity: { delay, duration: 1 },
        y: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: delay },
      }}
      className={`absolute w-24 sm:w-36 md:w-48 lg:w-64 aspect-3/4 bg-white p-1.5 sm:p-2 md:p-3 shadow-xl md:shadow-2xl rounded-sm border-4 sm:border-6 md:border-10 border-white ${className}`}
    >
      <div className="w-full h-full bg-gray-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img}
          className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
          alt="Work"
        />
      </div>
    </motion.div>
  );
}
