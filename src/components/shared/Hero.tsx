"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effect for decorative elements
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const scrollToSpinner = () => {
    const element = document.getElementById("spinner");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#faf7f2] flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* 1. Subtle Animated Mesh/Gradient Background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#FF6B6B]/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#1a2b56]/5 blur-[120px]" />
      </div>

      {/* 2. Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#1a2b56] z-10" />

      {/* 3. Floating Decorative Elements (Parallax) */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 right-[15%] hidden md:block pointer-events-none"
      >
        <div className="w-12 h-12 border-4 border-[#FF6B6B] rounded-lg rotate-12 opacity-20" />
      </motion.div>
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-40 left-[10%] hidden md:block pointer-events-none"
      >
        <div className="text-6xl opacity-10 filter grayscale">🍜</div>
      </motion.div>

      {/* Decorative circles bottom right */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-[-40px] right-[-40px] w-64 h-64 rounded-full border-2 border-[#1a2b56]/5 pointer-events-none"
      />
      <div className="absolute bottom-[-20px] right-[-20px] w-32 h-32 rounded-full border-2 border-[#1a2b56]/10 pointer-events-none" />

      {/* Main content */}
      <div className="w-full max-w-4xl text-left z-10">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-black tracking-[0.3em] uppercase text-[#1a2b56]/40 mb-7 flex items-center gap-3"
        >
          <span className="w-8 h-[1px] bg-[#1a2b56]/40" />A decision maker
        </motion.p>

        <div className="space-y-0">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-slackey text-[clamp(52px,12vw,110px)] leading-[0.85] text-[#1a2b56]"
          >
            Tv na &
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-slackey text-[clamp(52px,12vw,110px)] leading-[0.85] text-[#1a2b56] flex items-center gap-4 flex-wrap"
          >
            yum ey
            <motion.span
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: -2 }}
              transition={{ type: "spring", delay: 0.5 }}
              className="inline-block bg-[#FF6B6B] text-white px-6 py-2 rounded-2xl text-[clamp(18px,3vw,32px)] shadow-lg shadow-[#FF6B6B]/20"
            >
              for you
            </motion.span>
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-slackey text-[clamp(52px,12vw,110px)] leading-[0.85] text-[#1a2b56] mb-12"
          >
            kor ban
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex items-center gap-10 flex-wrap"
        >
          <p className="text-lg text-gray-500/80 leading-tight max-w-[240px] font-medium">
            Spin the wheel. <br />
            Pull the lever. <br />
            <span className="text-[#1a2b56]">Let fate decide.</span>
          </p>

          <motion.button
            onClick={scrollToSpinner}
            whileHover={{ scale: 1.05, backgroundColor: "#FF6B6B" }}
            whileTap={{ scale: 0.95 }}
            className="font-slackey bg-[#1a2b56] text-white text-xl px-10 py-5 rounded-2xl cursor-pointer shadow-xl shadow-[#1a2b56]/10 transition-colors"
          >
            Let&apos;s play →
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator with better styling */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1.5 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer opacity-40 hover:opacity-100 transition-opacity"
        onClick={scrollToSpinner}
      >
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#1a2b56]">
          Scroll
        </span>
        <div className="w-1 h-12 bg-gradient-to-b from-[#1a2b56] to-transparent rounded-full" />
      </motion.div>
    </section>
  );
}
