"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    // Hide header when scrolling down, show when scrolling up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    // Show Back to Top button after scrolling 400px
    if (latest > 400) {
      setShowBackToTop(true);
    } else {
      setShowBackToTop(false);
    }
  });

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: -100 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 w-full z-50 px-10 py-6 bg-transparent"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center">
          <div className="flex justify-start text-[13px] uppercase tracking-[0.2em] text-gray-500 font-black">
            <Link href="#" className="hover:text-black transition-colors">
              Works
            </Link>
          </div>

          <div className="flex justify-center items-center cursor-pointer">
            <Link
              href={"/"}
              className="flex font-slackey text-[28px] text-[#091f5b]"
            >
              <span className="px-1">Ey kor</span>
              <span>ban</span>
            </Link>
          </div>

          <div className="flex items-center justify-end gap-6 text-[13px] uppercase tracking-[0.2em] text-gray-500 font-black">
            <Link
              href="/about_us"
              className="hover:text-black transition-colors"
            >
              About Us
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
        className="fixed bottom-10 right-10 z-[60] w-14 h-14 bg-[#FF6B6B] border-4 border-[#2D2D2D] rounded-full shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] flex items-center justify-center text-white text-2xl hover:translate-y-[-4px] active:translate-y-[0px] transition-transform"
      >
        ↑
      </motion.button>
    </>
  );
}
