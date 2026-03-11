"use client";
import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, animate } from "framer-motion";
import Header from "../../content/Header";
import Footer from "../../footer/page";

export default function VerticalWheel() {
  const [items, setItems] = useState<string[]>([
    "Pizza",
    "Burgers",
    "Sushi",
    "Salad",
  ]);
  const [input, setInput] = useState("");
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const ITEM_HEIGHT = 60;
  const VISIBLE_HEIGHT = 180; // The container height (3 items visible)
  const CENTER_OFFSET = (VISIBLE_HEIGHT - ITEM_HEIGHT) / 2; // Usually 60px

  const y = useMotionValue(0);
  const springY = useSpring(y, { stiffness: 50, damping: 20 });

  // Create a massive list for the "infinite" look
  // We repeat the items 20 times.
  const displayItems = Array(20).fill(items).flat();

  useEffect(() => {
    const saved = localStorage.getItem("vertical-wheel-items");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) setItems(JSON.parse(saved));
  }, []);

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !items.includes(input.trim())) {
      setItems([...items, input.trim()]);
      setInput("");
    }
  };

  const spin = async () => {
    if (isSpinning || items.length < 1) return;
    setIsSpinning(true);
    setWinner(null);

    // 1. Pick the actual winner index
    const winnerIndex = Math.floor(Math.random() * items.length);

    // 2. Calculation:
    // Move down many "rounds" (e.g., 10 sets of the list)
    // Then add the winnerIndex.
    // Finally, add CENTER_OFFSET so the item is in the middle, not at the top.
    const rounds = 10;
    const targetY =
      -((rounds * items.length + winnerIndex) * ITEM_HEIGHT) + CENTER_OFFSET;

    const controls = animate(y, targetY, {
      type: "spring",
      stiffness: 35,
      damping: 15,
      restDelta: 0.01,
    });

    await controls;

    setIsSpinning(false);
    setWinner(items[winnerIndex]);

    // 3. Silent Reset
    // Snap back to the first set of items + offset so the next spin starts correctly
    y.set(-(winnerIndex * ITEM_HEIGHT) + CENTER_OFFSET);
  };

  return (
    <>
      <Header />
      <div className="pt-24 flex flex-col items-center w-full min-h-screen bg-[#fcf9f3]">
        <h1 className="font-slackey text-4xl mb-8 text-[#1a1a2e]">
          Slot Machine
        </h1>

        {/* Input & Tags */}
        <div className="w-full max-w-md px-6 mb-10">
          <form onSubmit={addItem} className="flex gap-2 mb-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add entry..."
              className="flex-1 px-4 py-3 rounded-xl border-4 border-[#2D2D2D] font-bold outline-none focus:ring-4 focus:ring-[#4ECDC4]"
            />
            <button
              type="submit"
              className="bg-[#4ECDC4] border-4 border-[#2D2D2D] px-6 rounded-xl font-slackey shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]"
            >
              +
            </button>
          </form>
          <div className="flex flex-wrap gap-2">
            {items.map((item, idx) => (
              <span
                key={idx}
                className="bg-white border-2 border-[#2D2D2D] rounded-lg px-3 py-1 font-bold text-xs flex items-center gap-2 shadow-sm"
              >
                {item}
                <button
                  onClick={() => setItems(items.filter((_, i) => i !== idx))}
                  className="text-red-500 font-black"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* SLOT MACHINE DISPLAY */}
        <div className="relative">
          {/* Pointer Arrows */}
          <div className="absolute top-1/2 -left-8 -translate-y-1/2 text-3xl text-[#FF6B6B] z-20">
            ▶
          </div>
          <div className="absolute top-1/2 -right-8 -translate-y-1/2 text-3xl text-[#FF6B6B] z-20">
            ◀
          </div>

          {/* Masking Container */}
          <div className="h-45 w-72 overflow-hidden bg-[#1a1a2e] border-8 border-[#2D2D2D] rounded-[40px] shadow-[15px_15px_0px_0px_rgba(45,45,45,1)] relative">
            {/* Glossy Effect */}
            <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/40 z-10 pointer-events-none" />

            <motion.div
              style={{ y: springY }}
              className="flex flex-col items-center"
            >
              {displayItems.map((item, i) => (
                <div
                  key={i}
                  style={{ height: ITEM_HEIGHT }}
                  className="flex items-center justify-center font-slackey text-3xl text-white w-full"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <button
          onClick={spin}
          disabled={isSpinning || items.length < 2}
          className="mt-14 bg-[#FF6B6B] text-white font-slackey text-2xl px-16 py-6 rounded-3xl border-4 border-[#2D2D2D] shadow-[8px_8px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all active:scale-95 disabled:grayscale"
        >
          {isSpinning ? "SPINNING..." : "PULL LEVER"}
        </button>

        {winner && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mt-8 text-4xl font-slackey text-[#1a1a2e] bg-yellow-400 px-8 py-2 rounded-xl border-4 border-[#2D2D2D]"
          >
            WINNER: {winner}!
          </motion.div>
        )}
      </div>
      <Footer />
    </>
  );
}
