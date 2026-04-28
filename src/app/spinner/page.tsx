"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SpinnerPage() {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);

  const handleNavigate = (path: string) => {
    setIsExiting(true);
    setTimeout(() => {
      router.push(path);
    }, 400);
  };

  return (
    <main
      id="spinner"
      className="min-h-screen bg-[#FFF9E6] pt-32 pb-12 px-6 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -100 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {/* --- TITLE SECTION --- */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#EEB211] border-2 border-[#2D2D2D] px-4 py-1 rounded-full font-bold text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] mb-6 inline-block"
            >
              Decision Tools
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-slackey italic text-5xl md:text-7xl text-[#1a2b56] mb-6"
            >
              Pick Your Style
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-600 text-lg max-w-xl mx-auto font-medium"
            >
              Can&apos;t decide? Choose between the classic spinning wheel or
              the high-speed slot machine to find your answer.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <SelectionCard
              title="Classic Wheel"
              description="The traditional spinning wheel experience."
              src="/assets/wheel.png"
              color="#4ECDC4"
              onClick={() => handleNavigate("/spinner/wheel_spinner")}
            />
            <SelectionCard
              title="Slot Machine"
              description="A vertical rolling drum for quick picks."
              src="/assets/slot.png"
              color="#FF6B6B"
              onClick={() => handleNavigate("/spinner/VerticalWheel")}
            />
          </div>
        </motion.div>
      </div>
    </main>
  );
}

function SelectionCard({
  title,
  description,
  src,
  color,
  onClick,
}: {
  title: string;
  description: string;
  src: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ y: -10 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white border-4 border-[#2D2D2D] p-8 rounded-[40px] text-left shadow-[12px_12px_0px_0px_rgba(45,45,45,1)] flex flex-col h-full group transition-all"
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 border-4 border-[#2D2D2D] shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]"
        style={{ backgroundColor: color }}
      >
        <Image
          src={src}
          alt={title}
          className=" object-contain"
          width={35}
          height={35}
        />
      </div>
      <h3 className="font-slackey text-3xl text-[#2D2D2D] mb-4 group-hover:text-[#e67e56] transition-colors">
        {title}
      </h3>
      <p className="text-gray-500 font-medium leading-relaxed mb-8">
        {description}
      </p>
      <div className="mt-auto font-slackey text-[#2D2D2D] flex items-center gap-2">
        CHOOSE THIS{" "}
        <span className="group-hover:translate-x-2 transition-transform">
          →
        </span>
      </div>
    </motion.button>
  );
}
