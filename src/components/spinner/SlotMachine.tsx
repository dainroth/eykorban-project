"use client";
import { useState } from "react";
import { motion, useMotionValue, useSpring, animate } from "motion/react";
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
  SLOT_SPIN_ITEMS,
  SLOT_STORAGE,
} from "./constants";

interface DisplayItem extends Entry {
  actualIndex: number;
}

const INITIAL_REEL_LENGTH = 12;
const INITIAL_REEL_Y = -(5 * SLOT_ITEM_HEIGHT) + SLOT_CENTER_OFFSET;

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

// Appends ordered items ending exactly on the winner
function appendSpinItems(
  existing: DisplayItem[],
  source: Entry[],
  winnerIdx: number,
): { newPool: DisplayItem[]; winnerAt: number } {
  // Continue sequentially from where the pool last stopped
  const lastIdx =
    existing.length > 0 ? existing[existing.length - 1].actualIndex : 0;

  const filler = buildOrderedItems(source, SLOT_SPIN_ITEMS, lastIdx + 1);

  // Force the last filler slot to be the winner
  filler[SLOT_SPIN_ITEMS - 1] = { ...source[winnerIdx], actualIndex: winnerIdx };

  // A few ordered items after the winner
  const afterWinner = buildOrderedItems(
    source,
    SLOT_LANDING_BUFFER,
    winnerIdx + 1,
  );

  const newPool = [...existing, ...filler, ...afterWinner];
  const winnerAt = existing.length + SLOT_SPIN_ITEMS - 1;
  return { newPool, winnerAt };
}

export default function SlotMachine() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<Winner | null>(null);
  const [displayItems, setDisplayItems] = useState<DisplayItem[]>([]);

  const y = useMotionValue(0);
  const springY = useSpring(y, { stiffness: 30, damping: 18 });

  const resetReel = (source: Entry[]) => {
    if (source.length > 0) {
      setDisplayItems(buildOrderedItems(source, INITIAL_REEL_LENGTH, 0));
      y.set(INITIAL_REEL_Y);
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
    if (displayItems.length === 0) resetReel(next);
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

    await animate(y, targetY, {
      type: "spring",
      stiffness: 25,
      damping: 22,
      restDelta: 0.01,
    });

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
            onAdd={handleAdd}
            onRemove={handleRemove}
            onAddSubItem={addSubItem}
            onRemoveSubItem={removeSubItem}
          />
        </div>

        {/* RIGHT: Slot Machine */}
        <div className="order-1 lg:order-2 flex flex-col items-center mb-10">
          <SlotReel items={displayItems} y={springY} isSpinning={isSpinning} />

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
