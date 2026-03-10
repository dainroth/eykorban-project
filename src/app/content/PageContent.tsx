"use client";

import SmoothScroll from "@/src/components/SmoothScroll";
import Header from "./Header"; // Adjust path as needed
import { motion } from "framer-motion";
import Hero from "./Hero";

export default function PageContent() {
  return (
    <SmoothScroll>
      <div className="bg-[#f7f6f3] min-h-[200vh] text-white selection:bg-blue-500/30">
        <Header />
        <Hero />
        <main className="pt-32 px-6 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center max-w-2xl"
          >
            <h1 className="text-6xl font-bold mb-6 bg-linear-to-b from-white to-gray-500 bg-clip-text text-transparent">
              Decisions made simple.
            </h1>
            <p className="text-gray-400 text-lg mb-12">
              Stop overthinking. Put your options in, spin the wheel, and let
              fate decide your next move.
            </p>
          </motion.div>

          {/* This is where your Spin Wheel component will go */}
          <div className="relative mt-12 w-full max-w-md aspect-square flex items-center justify-center border-2 border-dashed border-white/10 rounded-full">
            <p className="text-white/20 italic">Wheel Component Placeholder</p>
          </div>
        </main>
      </div>
    </SmoothScroll>
  );
}
