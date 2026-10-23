"use client";
import { motion, type MotionValue } from "motion/react";
import type { Entry } from "./types";
import { SLOT_ITEM_HEIGHT, SLOT_VISIBLE_HEIGHT } from "./constants";

const getFontSize = (name: string) => {
  if (name.length > 15) return "text-lg";
  if (name.length > 10) return "text-xl";
  return "text-3xl";
};

export default function SlotReel({
  items,
  y,
  isSpinning,
}: {
  items: Entry[];
  y: MotionValue<number>;
  isSpinning: boolean;
}) {
  return (
    <div className="relative">
      {/* Win line — exactly one item tall so the result sits inside it */}
      <div
        style={{ height: SLOT_ITEM_HEIGHT }}
        className="absolute top-1/2 left-0 w-full bg-coral/30 -translate-y-1/2 z-20 pointer-events-none"
      />

      <motion.div
        animate={{ x: isSpinning ? -8 : 4 }}
        className="absolute top-1/2 -left-8 -translate-y-1/2 z-30"
      >
        <div className="w-6 h-6 bg-coral border-4 border-ink rotate-45 rounded-sm shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]" />
      </motion.div>
      <motion.div
        animate={{ x: isSpinning ? 8 : -4 }}
        className="absolute top-1/2 -right-8 -translate-y-1/2 z-30"
      >
        <div className="w-6 h-6 bg-coral border-4 border-ink rotate-45 rounded-sm shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]" />
      </motion.div>

      {/* box-content: the height is the inner window, so the border doesn't push the centre off */}
      <div
        style={{ height: SLOT_VISIBLE_HEIGHT }}
        className="box-content w-72 md:w-100 overflow-hidden bg-[#1a1a2e] border-8 border-ink rounded-[40px] shadow-[15px_15px_0px_0px_rgba(45,45,45,1)] relative"
      >
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60 z-10 pointer-events-none" />
        <div
          style={{ height: SLOT_ITEM_HEIGHT }}
          className="absolute top-1/2 left-0 w-full -translate-y-1/2 border-y-2 border-white/10 bg-white/5 z-0"
        />

        <motion.div style={{ y }} className="flex flex-col items-center">
          {items.map((item, i) => (
            <div
              key={i}
              style={{ height: SLOT_ITEM_HEIGHT }}
              className={`flex items-center justify-center font-slackey ${getFontSize(item.name)} text-white w-full px-4 text-center leading-none ${
                isSpinning ? "blur-[2px] opacity-50" : "opacity-100"
              } transition-all`}
            >
              <span className="truncate">{item.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
