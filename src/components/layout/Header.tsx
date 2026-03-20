"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowBigUpDash } from "lucide-react";

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 150);
    setShowBackToTop(latest > 400);
  });

  return (
    <>
      <motion.header
        variants={{ visible: { y: 0 }, hidden: { y: -100 } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 w-full z-50 bg-[#fcf9f3]/80 backdrop-blur-md border-b-4 border-[#2D2D2D] px-4 py-3"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Brand/Logo */}
          <Link
            href="/"
            className="font-slackey text-xl md:text-2xl text-[#091f5b] whitespace-nowrap"
          >
            Ey kor ban
          </Link>

          {/* Action Area */}
          <div className="flex items-center gap-4 md:gap-8">
            {/* FIXED: Removed 'hidden md:block' so it shows on mobile */}
            <Link
              href="/about_us"
              className="bg-[#FF6B6B] border-[3px] border-[#2D2D2D] px-3 py-1.5 md:px-5 md:py-2 rounded-xl font-slackey text-xs md:text-sm shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              About Us
            </Link>

            <Link
              href="/work"
              className="bg-[#4ECDC4] border-[3px] border-[#2D2D2D] px-3 py-1.5 md:px-5 md:py-2 rounded-xl font-slackey text-xs md:text-sm shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              WORKS
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Back to Top Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: showBackToTop ? 1 : 0,
          opacity: showBackToTop ? 1 : 0,
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 w-12 h-12 md:w-14 md:h-14 bg-[#FF6B6B] border-4 border-[#2D2D2D] rounded-full shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] flex items-center justify-center text-white text-xl md:text-2xl hover:translate-y-1 active:translate-y-0 transition-transform"
      >
        <ArrowBigUpDash />
      </motion.button>
    </>
  );
}
