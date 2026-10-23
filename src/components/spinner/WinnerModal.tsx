"use client";
import { motion, AnimatePresence } from "motion/react";
import type { Winner } from "./types";

export default function WinnerModal({
  winner,
  heading,
  onKeep,
  onRemove,
}: {
  winner: Winner | null;
  heading: string;
  onKeep: () => void;
  onRemove: (index: number) => void;
}) {
  return (
    <AnimatePresence>
      {winner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="bg-white border-8 border-ink p-10 rounded-[48px] shadow-[24px_24px_0px_0px_rgba(45,45,45,1)] text-center max-w-sm w-full"
          >
            <h3 className="font-bold text-lg text-gray-400 mb-2 uppercase tracking-widest">
              {heading}
            </h3>
            <div className="font-slackey text-5xl text-crimson mb-4 leading-tight uppercase drop-shadow-sm">
              {winner.name}
            </div>

            {winner.subItems && winner.subItems.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 p-5 border-4 border-dashed border-mint rounded-3xl bg-mint/5"
              >
                <div className="flex flex-wrap gap-2 justify-center">
                  {winner.subItems.map((item, idx) => (
                    <span
                      key={idx}
                      className="font-slackey text-sm text-ink bg-white px-3 py-1.5 rounded-xl border-2 border-mint"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="flex flex-col gap-4 mt-10">
              <button
                onClick={onKeep}
                className="bg-mint border-4 border-ink font-slackey text-xl py-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
              >
                KEEP ENTRY
              </button>
              <button
                onClick={() => onRemove(winner.index)}
                className="bg-coral text-white border-4 border-ink font-slackey text-xl py-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
              >
                REMOVE ENTRY
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
