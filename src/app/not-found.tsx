"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#fcf9f3] flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* The "broken" Wheel Decoration */}
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, -10, 10, -5, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="relative mb-12"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-8 border-[#2D2D2D] bg-white shadow-[12px_12px_0px_0px_rgba(45,45,45,1)] flex items-center justify-center relative overflow-hidden">
            {/* Slices shown as "broken" */}
            <div className="absolute inset-0 bg-red-500 clip-path-polygon-[0%_0%,50%_50%,0%_100%]" />
            <div className="absolute inset-0 bg-blue-500 opacity-20" />

            <span className="font-slackey text-6xl md:text-8xl text-[#2D2D2D] z-10">
              ?
            </span>
          </div>

          {/* Floating "404" Tags */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-4 -right-8 bg-[#FF6B6B] text-white border-4 border-[#2D2D2D] px-4 py-1 rounded-xl font-slackey rotate-12 shadow-md"
          >
            404
          </motion.div>
        </motion.div>

        {/* Text Content */}
        <div className="text-center z-10">
          <h1 className="font-slackey text-4xl md:text-6xl text-[#091f5b] mb-4">
            Lost in the spin?
          </h1>
          <p className="text-gray-600 font-bold mb-10 max-w-xs sm:max-w-md mx-auto">
            It looks like this page took a wrong turn. Even the wheel
            couldn&apos;t decide where to put you (ㆆ_ㆆ)
          </p>

          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#4ECDC4] border-4 border-[#2D2D2D] px-10 py-4 rounded-2xl font-slackey text-xl shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              GO HOME
            </motion.button>
          </Link>
        </div>

        {/* Decorative Floating "Crap" */}
        <div className="absolute top-1/4 left-10 opacity-20 pointer-events-none font-slackey text-8xl select-none text-gray-300">
          !
        </div>
        <div className="absolute bottom-1/4 right-10 opacity-20 pointer-events-none font-slackey text-8xl select-none text-gray-300">
          ?
        </div>
      </main>
      <Footer />
    </>
  );
}
