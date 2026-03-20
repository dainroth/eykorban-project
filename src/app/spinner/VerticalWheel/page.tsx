"use client";
import { useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  animate,
  AnimatePresence,
} from "framer-motion";
import { FolderEdit, X } from "lucide-react";
import Link from "next/link";
import confetti from "canvas-confetti";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";

interface Entry {
  name: string;
  subItems: string[];
}

interface DisplayItem extends Entry {
  actualIndex: number;
}

export default function VerticalWheel() {
  const [items, setItems] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [subInput, setSubInput] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<{
    name: string;
    subItems?: string[];
    index: number;
  } | null>(null);
  const [isLoad, setIsLoad] = useState(false);
  const [displayItems, setDisplayItems] = useState<DisplayItem[]>([]);

  const ITEM_HEIGHT = 60;
  const VISIBLE_HEIGHT = 250;
  const CENTER_OFFSET = (VISIBLE_HEIGHT - ITEM_HEIGHT) / 2;
  const SPIN_ITEMS = 40;
  const LANDING_BUFFER = 5;

  const y = useMotionValue(0);
  const springY = useSpring(y, { stiffness: 30, damping: 18 });

  // Inside your component, near other states
  const [title, setTitle] = useState("What are we spinning for?");

  // Update your loading useEffect
  useEffect(() => {
    const savedTitle = localStorage.getItem("vertical-title-v2");
    if (savedTitle) setTitle(savedTitle);
  }, []);

  // Update your saving useEffect (add title to the dependency array)
  useEffect(() => {
    if (isLoad) {
      localStorage.setItem("vertical-wheel-v2", JSON.stringify(items));
      localStorage.setItem("vertical-title-v2", title); // Save title here
    }
  }, [items, title, isLoad]);

  useEffect(() => {
    const saved = localStorage.getItem("vertical-wheel-v2");
    if (saved) {
      try {
        const parsed: Entry[] = JSON.parse(saved);
        setItems(parsed);
        if (parsed.length > 0) {
          const initial = buildOrderedItems(parsed, 12, 0);
          setDisplayItems(initial);
          const startY = -(5 * ITEM_HEIGHT) + CENTER_OFFSET;
          y.set(startY);
        }
      } catch (e) {
        console.error(e);
      }
    }
    setIsLoad(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isLoad) {
      localStorage.setItem("vertical-wheel-v2", JSON.stringify(items));
    }
  }, [items, isLoad]);

  // Cycle through source items in order, wrapping around
  const buildOrderedItems = (
    source: Entry[],
    count: number,
    startIdx = 0,
  ): DisplayItem[] => {
    const pool: DisplayItem[] = [];
    for (let i = 0; i < count; i++) {
      const idx = (startIdx + i) % source.length;
      pool.push({ ...source[idx], actualIndex: idx });
    }
    return pool;
  };

  // Appends ordered items ending exactly on the winner
  const appendSpinItems = (
    existing: DisplayItem[],
    source: Entry[],
    winnerIdx: number,
  ): { newPool: DisplayItem[]; winnerAt: number } => {
    // Continue sequentially from where the pool last stopped
    const lastIdx =
      existing.length > 0 ? existing[existing.length - 1].actualIndex : 0;

    const filler = buildOrderedItems(source, SPIN_ITEMS, lastIdx + 1);

    // Force the last filler slot to be the winner
    filler[SPIN_ITEMS - 1] = { ...source[winnerIdx], actualIndex: winnerIdx };

    // A few ordered items after the winner
    const afterWinner = buildOrderedItems(
      source,
      LANDING_BUFFER,
      winnerIdx + 1,
    );

    const newPool = [...existing, ...filler, ...afterWinner];
    const winnerAt = existing.length + SPIN_ITEMS - 1;
    return { newPool, winnerAt };
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !items.find((i) => i.name === input.trim())) {
      const newItems = [...items, { name: input.trim(), subItems: [] }];
      setItems(newItems);
      setInput("");
      if (displayItems.length === 0) {
        const initial = buildOrderedItems(newItems, 12, 0);
        setDisplayItems(initial);
        const startY = -(5 * ITEM_HEIGHT) + CENTER_OFFSET;
        y.set(startY);
      }
    }
  };

  const spin = async () => {
    if (isSpinning || items.length < 1) return;
    setIsSpinning(true);
    setWinner(null);

    const winnerIndex = Math.floor(Math.random() * items.length);
    const selected = items[winnerIndex];

    const { newPool, winnerAt } = appendSpinItems(
      displayItems,
      items,
      winnerIndex,
    );
    setDisplayItems(newPool);

    const targetY = -(winnerAt * ITEM_HEIGHT) + CENTER_OFFSET;

    await new Promise((r) => setTimeout(r, 16));

    const controls = animate(y, targetY, {
      type: "spring",
      stiffness: 25,
      damping: 22,
      restDelta: 0.01,
    });

    await controls;

    setIsSpinning(false);
    setWinner({
      name: selected.name,
      subItems: selected.subItems.length > 0 ? selected.subItems : undefined,
      index: winnerIndex,
    });
  };

  const removeOption = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    if (newItems.length > 0) {
      const initial = buildOrderedItems(newItems, 12, 0);
      setDisplayItems(initial);
      const startY = -(5 * ITEM_HEIGHT) + CENTER_OFFSET;
      y.set(startY);
    } else {
      setDisplayItems([]);
    }
    if (editingIndex === index) setEditingIndex(null);
  };

  useEffect(() => {
    if (winner) {
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const defaults = {
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        zIndex: 100,
      };

      const randomInRange = (min: number, max: number) =>
        Math.random() * (max - min) + min;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ["#FF6B6B", "#4ECDC4", "#EEB211", "#1a1a2e", "#D50F25"],
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ["#FF6B6B", "#4ECDC4", "#EEB211", "#1a1a2e", "#D50F25"],
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [winner]);

  return (
    <>
      <Header />
      <main className="pt-32 pb-20 px-6 flex flex-col items-center w-full min-h-screen bg-[#fcf9f3]">
        {/* Mode Toggle */}
        <div className="flex flex-col items-center gap-6 mb-12 w-full">
          <div className="flex gap-2 bg-white border-4 border-[#2D2D2D] rounded-2xl p-1.5 shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
            <Link
              href="/spinner/wheel_spinner"
              className="bg-white text-[#2D2D2D] font-slackey px-6 py-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              Wheel
            </Link>
            <div className="bg-[#4ECDC4] text-[#2D2D2D] font-slackey px-6 py-2 rounded-xl">
              Slot
            </div>
          </div>

          {/* Auto-stretching Title */}
          <div className="relative group flex justify-center w-full px-4">
            {/* The Container that naturally grows with the text */}
            <div className="relative inline-flex flex-col items-center max-w-full">
              {/* GHOST ELEMENT: This creates the actual shape/width */}
              <span
                className="invisible font-slackey text-xl md:text-3xl px-8 md:px-10 py-3 whitespace-pre border-4 border-transparent"
                aria-hidden="true"
              >
                {title || "Enter your spin..."}
              </span>

              {/* ACTUAL INPUT: Sits exactly on top of the ghost */}
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your spin..."
                className="absolute inset-0 w-full h-full bg-[#EEB211] text-[#2D2D2D] font-slackey 
                 text-xl md:text-3xl px-8 md:px-10 py-3 
                 border-4 border-[#2D2D2D] rounded-2xl 
                 shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] md:shadow-[6px_6px_0px_0px_rgba(45,45,45,1)]
                 text-center outline-none"
              />
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center w-full max-w-7xl"
        >
          {/* LEFT: Input Section */}
          <div className="w-full max-w-sm order-2 lg:order-1">
            <h2 className="font-slackey text-3xl mb-6 text-[#2D2D2D]">
              Entries ({items.length})
            </h2>
            <form onSubmit={addItem} className="flex gap-2 mb-6">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Add Category..."
                className="flex-1 px-4 py-3 bg-white border-4 border-[#2D2D2D] rounded-xl font-bold outline-none shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]"
              />
              <button
                type="submit"
                className="bg-[#4ECDC4] border-4 border-[#2D2D2D] px-6 rounded-xl font-slackey shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] active:translate-y-1 active:shadow-none transition-all"
              >
                +
              </button>
            </form>

            <div className="bg-white border-4 border-[#2D2D2D] rounded-2xl p-2 max-h-96 overflow-y-auto shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              {items.length === 0 && (
                <p className="text-gray-400 p-4 text-center font-bold">
                  No entries yet!
                </p>
              )}
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="border-b-2 border-gray-100 last:border-0 p-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#2D2D2D]">
                      {item.name}
                    </span>
                    <div className="flex gap-2 items-center">
                      <button
                        onClick={() =>
                          setEditingIndex(editingIndex === idx ? null : idx)
                        }
                        className="text-[#4ECDC4] cursor-pointer hover:scale-110 transition-transform"
                      >
                        <FolderEdit size={18} />
                      </button>
                      <button
                        onClick={() => removeOption(idx)}
                        className="text-red-500 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  {editingIndex === idx && (
                    <div className="mt-3 pt-3 border-t border-dashed">
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (subInput.trim()) {
                            const newItems = [...items];
                            newItems[idx].subItems.push(subInput.trim());
                            setItems(newItems);
                            setSubInput("");
                          }
                        }}
                        className="flex gap-1 mb-2"
                      >
                        <input
                          value={subInput}
                          onChange={(e) => setSubInput(e.target.value)}
                          placeholder="Add specific..."
                          className="text-sm p-1 border-2 border-[#2D2D2D] rounded w-full font-semibold outline-none"
                        />
                        <button
                          type="submit"
                          className="bg-[#EEB211] border-2 border-[#2D2D2D] px-2 rounded font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </form>
                      <div className="flex flex-wrap gap-1">
                        {item.subItems.map((s, si) => (
                          <span
                            key={si}
                            className="text-[14px] bg-white px-2 py-0.5 rounded border border-[#2D2D2D] font-bold flex items-center gap-1"
                          >
                            {s}{" "}
                            <X
                              size={10}
                              className="cursor-pointer text-red-400"
                              onClick={() => {
                                const newItems = [...items];
                                newItems[idx].subItems.splice(si, 1);
                                setItems(newItems);
                              }}
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Slot Machine */}
          <div className="order-1 lg:order-2 flex flex-col items-center mb-10">
            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-11 bg-[#FF6B6B]/30 -translate-y-1/2 z-20 pointer-events-none" />

              <motion.div
                animate={{ x: isSpinning ? -8 : 4 }}
                className="absolute top-1/2 -left-8 -translate-y-1/2 z-30"
              >
                <div className="w-6 h-6 bg-[#FF6B6B] border-4 border-[#2D2D2D] rotate-45 rounded-sm shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]" />
              </motion.div>
              <motion.div
                animate={{ x: isSpinning ? 8 : -4 }}
                className="absolute top-1/2 -right-8 -translate-y-1/2 z-30"
              >
                <div className="w-6 h-6 bg-[#FF6B6B] border-4 border-[#2D2D2D] rotate-45 rounded-sm shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]" />
              </motion.div>

              <div
                style={{ height: VISIBLE_HEIGHT }}
                className="w-72 md:w-100 overflow-hidden bg-[#1a1a2e] border-8 border-[#2D2D2D] rounded-[40px] shadow-[15px_15px_0px_0px_rgba(45,45,45,1)] relative"
              >
                <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60 z-10 pointer-events-none" />
                <div className="absolute top-1/2 left-0 w-full h-16 -translate-y-1/2 border-y-2 border-white/10 bg-white/5 z-0" />

                <motion.div
                  style={{ y: springY }}
                  className="flex flex-col items-center"
                >
                  {displayItems.map((item, i) => {
                    const getFontSize = (name: string) => {
                      if (name.length > 15) return "text-lg";
                      if (name.length > 10) return "text-xl";
                      return "text-3xl";
                    };

                    return (
                      <div
                        key={i}
                        style={{ height: ITEM_HEIGHT }}
                        className={`flex items-center justify-center font-slackey ${getFontSize(item.name)} text-white w-full px-4 text-center leading-none ${
                          isSpinning ? "blur-[2px] opacity-50" : "opacity-100"
                        } transition-all`}
                      >
                        <span className="truncate">{item.name}</span>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>

            <button
              onClick={spin}
              disabled={isSpinning || items.length < 1}
              className="mt-20 bg-[#FF6B6B] text-white font-slackey text-xl px-16 py-6 rounded-3xl border-4 cursor-pointer border-[#2D2D2D] shadow-[8px_8px_0px_0px_rgba(45,45,45,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:grayscale"
            >
              {isSpinning ? "SPINNING..." : "PULL LEVER"}
            </button>
          </div>
        </motion.div>

        {/* WINNER MODAL */}
        <AnimatePresence>
          {winner && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="bg-white border-8 border-[#2D2D2D] p-10 rounded-[40px] shadow-[20px_20px_0px_0px_rgba(45,45,45,1)] text-center max-w-sm w-full"
              >
                <p className="text-gray-400 font-bold uppercase text-xs mb-2">
                  Machine Landed On
                </p>
                <div className="font-slackey text-4xl text-[#D50F25] mb-2">
                  {winner.name}
                </div>

                {winner.subItems && winner.subItems.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-4 p-4 border-4 border-dashed border-[#4ECDC4] rounded-2xl bg-[#4ECDC4]/10"
                  >
                    <p className="text-[10px] font-black uppercase text-[#4ECDC4] mb-1">
                      Options...
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {winner.subItems.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 + idx * 0.1 }}
                          className="font-slackey text-lg text-[#1a2b56] bg-white px-3 py-1 rounded-lg border-2 border-[#4ECDC4]"
                        >
                          {item}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                <div className="flex flex-col gap-3 mt-8">
                  <button
                    onClick={() => setWinner(null)}
                    className="bg-[#4ECDC4] cursor-pointer border-4 border-[#2D2D2D] font-slackey text-xl py-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    keep
                  </button>
                  <button
                    onClick={() => {
                      removeOption(winner.index);
                      setWinner(null);
                    }}
                    className="bg-[#FF6B6B] text-white border-4 border-[#2D2D2D] font-slackey text-xl py-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    remove
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
