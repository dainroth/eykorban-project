"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useSpinnerEntries } from "@/hooks/useSpinnerEntries";
import { useWinnerConfetti } from "@/hooks/useWinnerConfetti";
import SpinnerModeToggle from "./SpinnerModeToggle";
import SpinnerTitleInput from "./SpinnerTitleInput";
import EntryList from "./EntryList";
import Wheel from "./Wheel";
import WinnerModal from "./WinnerModal";
import { toWinner, type Winner } from "./types";
import {
  WHEEL_CONFETTI_COLORS,
  WHEEL_MAX_ENTRIES,
  WHEEL_STORAGE,
} from "./constants";

export default function WheelSpinner() {
  const {
    entries,
    title,
    setTitle,
    addEntry,
    removeEntry,
    addSubItem,
    removeSubItem,
  } = useSpinnerEntries({
    storageKeys: WHEEL_STORAGE,
    maxEntries: WHEEL_MAX_ENTRIES,
  });
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<Winner | null>(null);

  useWinnerConfetti(winner, WHEEL_CONFETTI_COLORS);

  const spinWheel = () => {
    if (isSpinning || entries.length < 1) return;
    setWinner(null);
    setIsSpinning(true);

    // Pick the winner first, then calculate where the wheel needs to stop
    const winnerIndex = Math.floor(Math.random() * entries.length);
    const sliceDeg = 360 / entries.length;

    // The pointer sits at the top. The SVG is rotated -90deg so slice 0 starts
    // at the left. We need the CENTER of the winning slice to align with the top pointer.
    // Each slice i spans [i * sliceDeg, (i+1) * sliceDeg] in the SVG's rotated frame.
    // To land slice center at top (pointer at 0deg visual), we rotate to:
    //   -(winnerIndex * sliceDeg + sliceDeg / 2)
    // but we also need to cancel out accumulated rotation from previous spins.
    const currentAngle = rotation % 360;
    const targetAngle = -(winnerIndex * sliceDeg + sliceDeg / 2);
    // How many degrees to add so we land correctly, plus at least 5 full spins
    const delta = (((targetAngle - currentAngle) % 360) + 360) % 360;
    const fullSpins = (5 + Math.floor(Math.random() * 3)) * 360;
    setRotation(rotation + fullSpins + delta);

    setTimeout(() => {
      setIsSpinning(false);
      setWinner(toWinner(entries[winnerIndex], winnerIndex));
    }, 4000);
  };

  return (
    <main className="pt-32 pb-20 px-6 flex flex-col items-center min-h-screen bg-cream">
      {/* Top Section: Navigation and Title */}
      <div className="flex flex-col items-center gap-6 mb-12 w-full">
        <SpinnerModeToggle active="wheel" />
        <SpinnerTitleInput value={title} onChange={setTitle} />
      </div>

      {/* Main Content: Two-Column Grid */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-7xl items-start"
      >
        {/* LEFT COLUMN: Entry List (Span 4) */}
        <div className="lg:col-span-4 flex flex-col w-full order-2 lg:order-1">
          <EntryList
            entries={entries}
            placeholder="Add name..."
            onAdd={(name) => addEntry(name) !== null}
            onRemove={removeEntry}
            onAddSubItem={addSubItem}
            onRemoveSubItem={removeSubItem}
          />
        </div>

        {/* RIGHT COLUMN: Wheel & Interaction (Span 8) */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center order-1 lg:order-2 self-center">
          <Wheel entries={entries} rotation={rotation} />

          <button
            onClick={spinWheel}
            disabled={isSpinning || entries.length < 1}
            className="mt-16 bg-coral text-white font-slackey text-2xl px-20 py-6 rounded-[32px] border-4 border-ink shadow-[10px_10px_0px_0px_rgba(45,45,45,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:grayscale disabled:cursor-not-allowed"
          >
            {isSpinning ? "SPINNING..." : "CLICK TO SPIN"}
          </button>
        </div>
      </motion.div>

      <WinnerModal
        winner={winner}
        heading="The Winner is"
        onKeep={() => setWinner(null)}
        onRemove={(index) => {
          removeEntry(index);
          setWinner(null);
        }}
      />
    </main>
  );
}
