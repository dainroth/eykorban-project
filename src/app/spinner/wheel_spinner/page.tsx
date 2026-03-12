/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../../content/Header";
import Footer from "../../footer/page";
// import confetti from "canvas-confetti";

export default function WheelSpinner() {
  const [options, setOptions] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<{ name: string; index: number } | null>(
    null,
  );
  const [isLoad, setIsLoad] = useState(false);

  const colors = [
    "#3369E8",
    "#D50F25",
    "#EEB211",
    "#009925",
    "#8E44AD",
    "#F39C12",
  ];

  useEffect(() => {
    const saved = localStorage.getItem("wheel-options");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setOptions(parsed);
      } catch (e) {
        console.error("Failed to parse local storage", e);
      }
    }
    setIsLoad(true);
  }, []);

  useEffect(() => {
    if (isLoad) {
      localStorage.setItem("wheel-options", JSON.stringify(options));
    }
  }, [options, isLoad]);

  const addOption = (e: React.FormEvent) => {
    e.preventDefault();
    const val = inputValue.trim();
    if (val && options.length < 20 && !options.includes(val)) {
      setOptions([...options, val]);
      setInputValue("");
    }
  };

  const removeOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  const removeWinner = () => {
    if (winner) {
      removeOption(winner.index);
      setWinner(null);
    }
  };

  const spinWheel = () => {
    if (isSpinning || options.length < 1) return;

    setWinner(null);
    setIsSpinning(true);

    const spinDegrees = 1800 + Math.random() * 360;
    const newRotation = rotation + spinDegrees;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);

      // 1. Get the net rotation (0-359)
      const actualDeg = newRotation % 360;

      // 2. How big is each slice?
      const sliceDeg = 360 / options.length;

      /**
       * 3. THE CALCULATION:
       * Since the pointer is at the TOP (12 o'clock), and our SVG
       * starts drawing at the TOP (due to -rotate-90), the slice at the
       * pointer is simply the one that rotated into that 0-degree spot.
       **/
      const winnerIndex =
        Math.floor((360 - actualDeg) / sliceDeg) % options.length;

      setWinner({ name: options[winnerIndex], index: winnerIndex });
    }, 4000);
  };

  return (
    <>
      <main className="pt-32 pb-20 px-6 flex flex-col items-center min-h-screen bg-[#fcf9f3]">
        <Header />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-12 items-start justify-center w-full max-w-7xl"
        >
          {/* LEFT: Input & List Section */}
          <div className="w-full max-w-sm order-2 lg:order-1">
            <h2 className="font-slackey text-3xl mb-6 text-[#2D2D2D]">
              Entries ({options.length})
            </h2>

            <form onSubmit={addOption} className="flex gap-2 mb-6">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add name..."
                className="flex-1 px-4 py-3 bg-white text-black rounded-xl border-4 border-[#2D2D2D] font-bold focus:ring-4 focus:ring-[#4ECDC4] outline-none"
              />
              <button
                type="submit"
                className="bg-[#4ECDC4] border-4 border-[#2D2D2D] px-6 rounded-xl font-slackey shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
              >
                ADD
              </button>
            </form>

            {/* LIST OF ENTRIES */}
            <div className="bg-white border-4 border-[#2D2D2D] rounded-2xl p-2 max-h-96 overflow-y-auto shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              {options.length === 0 && (
                <p className="text-gray-400 p-4 text-center font-bold">
                  No entries yet!
                </p>
              )}
              {options.map((opt, i) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className="flex justify-between items-center p-3 border-b-2 border-gray-100 last:border-0"
                >
                  <span className="font-bold text-[#2D2D2D]">{opt}</span>
                  <button
                    onClick={() => removeOption(i)}
                    className="text-red-500 hover:scale-125 transition-transform px-2 font-black"
                  >
                    ✕
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: The Wheel UI */}
          <div className="relative order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-[320px] h-80 md:w-125 md:h-125">
              {/* THE TICKER */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 drop-shadow-md">
                <div className="w-12 h-12 bg-white border-4 border-[#2D2D2D] rotate-45 rounded-tl-full rounded-br-lg shadow-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#2D2D2D] rounded-full" />
                </div>
              </div>

              {/* THE WHEEL */}
              <motion.div
                animate={{ rotate: rotation }}
                transition={{ duration: 4, ease: [0.15, 0, 0.15, 1] }}
                className="w-full h-full rounded-full border-12 border-[#2D2D2D] shadow-[15px_15px_0px_0px_rgba(45,45,45,1)] bg-white overflow-hidden relative"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  {options.length === 1 ? (
                    <circle cx="50" cy="50" r="50" fill={colors[0]} />
                  ) : (
                    options.map((_, i) => {
                      const angle = 360 / options.length;
                      const startAngle = i * angle;
                      const endAngle = startAngle + angle;
                      const x1 =
                        50 + 50 * Math.cos((Math.PI * startAngle) / 180);
                      const y1 =
                        50 + 50 * Math.sin((Math.PI * startAngle) / 180);
                      const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
                      const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);

                      return (
                        <g key={i}>
                          <path
                            d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                            fill={colors[i % colors.length]}
                            stroke="white"
                            strokeWidth="0.5"
                          />
                          <text
                            x="85"
                            y="50"
                            transform={`rotate(${startAngle + angle / 2}, 50, 50)`}
                            fill="white"
                            style={{
                              fontSize: options.length > 10 ? "3px" : "4px",
                            }}
                            fontWeight="900"
                            textAnchor="end"
                            className="font-sans"
                          >
                            {options[i].toUpperCase()}
                          </text>
                        </g>
                      );
                    })
                  )}
                </svg>
                <div className="absolute inset-0 rounded-full bg-linear-to-tr from-transparent via-white/10 to-white/30 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white border-4 border-[#2D2D2D] rounded-full z-10" />
              </motion.div>
            </div>

            <button
              onClick={spinWheel}
              disabled={isSpinning || options.length < 1}
              className="mt-12 bg-[#FF6B6B] text-white font-slackey text-xl px-16 py-6 rounded-3xl border-4 border-[#2D2D2D] shadow-[8px_8px_0px_0px_rgba(45,45,45,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:grayscale"
            >
              {isSpinning ? "SPINNING..." : "CLICK TO SPIN"}
            </button>
          </div>
        </motion.div>

        {/* WINNER MODAL */}
        <AnimatePresence>
          {winner && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                className="bg-white border-8 border-[#2D2D2D] p-10 rounded-[40px] shadow-[20px_20px_0px_0px_rgba(45,45,45,1)] text-center max-w-sm w-full"
              >
                <h3 className="font-bold text-xl text-gray-500 mb-2 uppercase">
                  Result
                </h3>
                <div className="font-slackey text-4xl text-[#D50F25] mb-8 wrap-break-words leading-tight">
                  {winner.name}
                </div>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => setWinner(null)}
                    className="bg-[#4ECDC4] border-4 border-[#2D2D2D] font-slackey text-xl py-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    KEEP IN LIST
                  </button>
                  <button
                    onClick={removeWinner}
                    className="bg-[#FF6B6B] text-white border-4 border-[#2D2D2D] font-slackey text-xl py-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    REMOVE WINNER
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
