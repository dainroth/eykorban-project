"use client";
import { useState } from "react";
import { flushSync } from "react-dom";
import { motion, useMotionValue, animate } from "motion/react";
import { useSpinnerEntries } from "@/hooks/useSpinnerEntries";
import { useWinnerConfetti } from "@/hooks/useWinnerConfetti";
import SpinnerModeToggle from "./SpinnerModeToggle";
import SpinnerTitleInput from "./SpinnerTitleInput";
import EntryList from "./EntryList";
import SlotReel from "./SlotReel";
import WinnerModal from "./WinnerModal";
import { toWinner, type Entry, type Winner } from "./types";
import {
  SLOT_CENTER_OFFSET,
  SLOT_CONFETTI_COLORS,
  SLOT_ITEM_HEIGHT,
  SLOT_LANDING_BUFFER,
  SLOT_SPIN_EASE,
  SLOT_SPIN_ITEMS,
  SLOT_SPIN_SECONDS,
  SLOT_STORAGE,
} from "./constants";

interface DisplayItem extends Entry {
  actualIndex: number;
}

// The resting reel: REEL_LENGTH items with the one at REEL_CENTER_INDEX on the win line
const REEL_LENGTH = 12;
const REEL_CENTER_INDEX = 5;
const REEL_REST_Y = -(REEL_CENTER_INDEX * SLOT_ITEM_HEIGHT) + SLOT_CENTER_OFFSET;

const mod = (a: number, n: number) => ((a % n) + n) % n;

/** A resting reel with source[centerIdx] on the win line */
function buildRestingReel(source: Entry[], centerIdx: number) {
  return buildOrderedItems(
    source,
    REEL_LENGTH,
    mod(centerIdx - REEL_CENTER_INDEX, source.length),
  );
}

// Cycle through source items in order, wrapping around
function buildOrderedItems(
  source: Entry[],
  count: number,
  startIdx = 0,
): DisplayItem[] {
  const pool: DisplayItem[] = [];
  for (let i = 0; i < count; i++) {
    const idx = (startIdx + i) % source.length;
    pool.push({ ...source[idx], actualIndex: idx });
  }
  return pool;
}

// Appends items that keep the reel's order and naturally arrive at the winner
function appendSpinItems(
  existing: DisplayItem[],
  source: Entry[],
  winnerIdx: number,
): { newPool: DisplayItem[]; winnerAt: number } {
  // Continue sequentially from where the pool last stopped
  const lastIdx =
    existing.length > 0
      ? existing[existing.length - 1].actualIndex
      : source.length - 1;

  // Roll at least SLOT_SPIN_ITEMS, plus however many more it takes for the
  // sequence to reach the winner — no item is ever skipped or swapped in
  const steps =
    SLOT_SPIN_ITEMS + mod(winnerIdx - lastIdx - SLOT_SPIN_ITEMS, source.length);

  // ...plus a few items after the winner so the window isn't empty below it
  const spinItems = buildOrderedItems(
    source,
    steps + SLOT_LANDING_BUFFER,
    lastIdx + 1,
  );

  return {
    newPool: [...existing, ...spinItems],
    winnerAt: existing.length + steps - 1,
  };
}

export default function SlotMachine() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<Winner | null>(null);
  const [displayItems, setDisplayItems] = useState<DisplayItem[]>([]);

  const y = useMotionValue(REEL_REST_Y);

  const resetReel = (source: Entry[], centerIdx = 0) => {
    if (source.length > 0) {
      setDisplayItems(buildRestingReel(source, centerIdx));
      y.set(REEL_REST_Y);
    } else {
      setDisplayItems([]);
    }
  };

  const {
    entries,
    title,
    setTitle,
    addEntry,
    removeEntry,
    addSubItem,
    removeSubItem,
  } = useSpinnerEntries({ storageKeys: SLOT_STORAGE, onLoad: resetReel });

  useWinnerConfetti(winner, SLOT_CONFETTI_COLORS);

  const handleAdd = (name: string) => {
    const next = addEntry(name);
    if (!next) return false;
    // Rebuild so the new entry actually shows up on the reel
    resetReel(next);
    return true;
  };

  const handleRemove = (index: number) => {
    resetReel(removeEntry(index));
  };

  const spin = async () => {
    if (isSpinning || entries.length < 1) return;
    setIsSpinning(true);
    setWinner(null);

    const winnerIndex = Math.floor(Math.random() * entries.length);
    const selected = entries[winnerIndex];

    const { newPool, winnerAt } = appendSpinItems(
      displayItems,
      entries,
      winnerIndex,
    );
    setDisplayItems(newPool);

    const targetY = -(winnerAt * SLOT_ITEM_HEIGHT) + SLOT_CENTER_OFFSET;

    // Let the new items render before animating
    await new Promise((r) => setTimeout(r, 16));

    // A single animation drives the reel, so it has visually stopped when this resolves
    await animate(y, targetY, {
      duration: SLOT_SPIN_SECONDS,
      ease: SLOT_SPIN_EASE,
    });

    // Swap the long spin pool for a short resting reel that looks identical
    // (same items around the win line), so the DOM doesn't grow every spin
    flushSync(() => setDisplayItems(buildRestingReel(entries, winnerIndex)));
    y.set(REEL_REST_Y);

    setIsSpinning(false);
    setWinner(toWinner(selected, winnerIndex));
  };

  return (
    <main className="pt-32 pb-20 px-6 flex flex-col items-center w-full min-h-screen bg-cream">
      {/* Mode Toggle */}
      <div className="flex flex-col items-center gap-6 mb-12 w-full">
        <SpinnerModeToggle active="slot" />
        <SpinnerTitleInput value={title} onChange={setTitle} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center w-full max-w-7xl"
      >
        {/* LEFT: Input Section */}
        <div className="w-full max-w-sm order-2 lg:order-1">
          <EntryList
            entries={entries}
            placeholder="Add Category..."
            disabled={isSpinning}
            onAdd={handleAdd}
            onRemove={handleRemove}
            onAddSubItem={addSubItem}
            onRemoveSubItem={removeSubItem}
          />
        </div>

        {/* RIGHT: Slot Machine */}
        <div className="order-1 lg:order-2 flex flex-col items-center mb-10">
          <SlotReel items={displayItems} y={y} isSpinning={isSpinning} />

          <button
            onClick={spin}
            disabled={isSpinning || entries.length < 1}
            className="mt-20 bg-coral text-white font-slackey text-xl px-16 py-6 rounded-3xl border-4 cursor-pointer border-ink shadow-[8px_8px_0px_0px_rgba(45,45,45,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:grayscale"
          >
            {isSpinning ? "SPINNING..." : "PULL LEVER"}
          </button>
        </div>
      </motion.div>

      <WinnerModal
        winner={winner}
        heading="Machine Landed On"
        onKeep={() => setWinner(null)}
        onRemove={(index) => {
          handleRemove(index);
          setWinner(null);
        }}
      />
    </main>
  );
}
