/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderEdit, X, XIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import confetti from "canvas-confetti";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";

interface Entry {
  name: string;
  subItems: string[];
}

export default function WheelSpinner() {
  const [options, setOptions] = useState<Entry[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [subInputValue, setSubInputValue] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<{
    name: string;
    subItems?: string[];
    index: number;
  } | null>(null);
  const [isLoad, setIsLoad] = useState(false);

  const colors = [
    "#3369E8",
    "#D50F25",
    "#EEB211",
    "#009925",
    "#8E44AD",
    "#F39C12",
  ];

  // Inside your component, near other states
  const [title, setTitle] = useState("What are we spinning for?");

  // Update your loading useEffect
  useEffect(() => {
    const savedTitle = localStorage.getItem("wheel-title-v2");
    if (savedTitle) setTitle(savedTitle);
  }, []);

  // Update your saving useEffect (add title to the dependency array)
  useEffect(() => {
    if (isLoad) {
      localStorage.setItem("wheel-options-v2", JSON.stringify(options));
      localStorage.setItem("wheel-title-v2", title); // Save title here
    }
  }, [options, title, isLoad]);

  useEffect(() => {
    const saved = localStorage.getItem("wheel-options-v2");
    if (saved) {
      try {
        setOptions(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    setIsLoad(true);
  }, []);

  useEffect(() => {
    if (isLoad)
      localStorage.setItem("wheel-options-v2", JSON.stringify(options));
  }, [options, isLoad]);

  const addOption = (e: React.FormEvent) => {
    e.preventDefault();
    const val = inputValue.trim();
    if (val && options.length < 20 && !options.find((o) => o.name === val)) {
      setOptions([...options, { name: val, subItems: [] }]);
      setInputValue("");
    }
  };

  const removeOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index));
    if (editingIndex === index) setEditingIndex(null);
  };

  const addSubItem = (index: number) => {
    const val = subInputValue.trim();
    if (val) {
      const newOptions = [...options];
      newOptions[index].subItems.push(val);
      setOptions(newOptions);
      setSubInputValue("");
    }
  };

  const removeSubItem = (optIndex: number, subIndex: number) => {
    const newOptions = [...options];
    newOptions[optIndex].subItems = newOptions[optIndex].subItems.filter(
      (_, i) => i !== subIndex,
    );
    setOptions(newOptions);
  };

  const spinWheel = () => {
    if (isSpinning || options.length < 1) return;
    setWinner(null);
    setIsSpinning(true);

    // Pick the winner first, then calculate where the wheel needs to stop
    const winnerIndex = Math.floor(Math.random() * options.length);
    const sliceDeg = 360 / options.length;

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
    const newRotation = rotation + fullSpins + delta;

    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const selected = options[winnerIndex];
      setWinner({
        name: selected.name,
        subItems: selected.subItems.length > 0 ? selected.subItems : undefined,
        index: winnerIndex,
      });
    }, 4000);
  };

  // Confetti effect when winner is revealed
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
          colors: ["#3369E8", "#D50F25", "#EEB211", "#009925", "#8E44AD"],
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ["#3369E8", "#D50F25", "#EEB211", "#009925", "#8E44AD"],
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [winner]);

  return (
    <>
      <main className="pt-32 pb-20 px-6 flex flex-col items-center min-h-screen bg-[#fcf9f3]">
        <Header />

        {/* Top Section: Navigation and Title */}
        <div className="flex flex-col items-center gap-6 mb-12 w-full">
          <div className="flex gap-2 bg-white border-4 border-[#2D2D2D] rounded-2xl p-1.5 shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
            <div className="bg-[#4ECDC4] text-[#2D2D2D] font-slackey px-4 py-1.5 rounded-xl text-sm">
              Wheel
            </div>
            <Link
              href="/spinner/VerticalWheel"
              className="font-slackey px-4 py-1.5 text-sm"
            >
              Slot
            </Link>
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

        {/* Main Content: Two-Column Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-7xl items-start"
        >
          {/* LEFT COLUMN: Entry List (Span 4) */}
          <div className="lg:col-span-4 flex flex-col w-full order-2 lg:order-1">
            <div className="flex justify-between items-end mb-4">
              <h2 className="font-slackey text-2xl text-[#2D2D2D]">
                Entries ({options.length})
              </h2>
            </div>

            <form onSubmit={addOption} className="flex gap-2 mb-4">
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add name..."
                className="flex-1 px-4 py-2 bg-white border-4 border-[#2D2D2D] rounded-xl font-bold outline-none shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] text-sm"
              />
              <button
                type="submit"
                className="bg-[#4ECDC4] border-4 border-[#2D2D2D] px-4 rounded-xl font-slackey shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] active:translate-y-0.5 active:shadow-none transition-all text-sm"
              >
                ADD
              </button>
            </form>

            {/* Scrollable Container with Fixed Height */}
            <div className="bg-white border-4 border-[#2D2D2D] rounded-2xl p-2 max-h-96 overflow-y-auto shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              {options.length === 0 ? (
                <p className="text-gray-400 p-8 text-center font-bold">
                  No entries yet!
                </p>
              ) : (
                options.map((opt, i) => (
                  <div
                    key={i}
                    className="border-b-2 border-gray-100 last:border-0 p-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg text-[#2D2D2D] truncate max-w-45">
                        {opt.name}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            setEditingIndex(editingIndex === i ? null : i)
                          }
                          className="text-[#4ECDC4] hover:scale-110 transition-transform"
                        >
                          <FolderEdit size={18} />
                        </button>
                        <button
                          onClick={() => removeOption(i)}
                          className="text-red-500 hover:scale-110 transition-transform"
                        >
                          <XIcon size={18} />
                        </button>
                      </div>
                    </div>

                    <AnimatePresence>
                      {editingIndex === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden mt-3 bg-gray-50 rounded-xl p-3 border-2 border-[#2D2D2D]"
                        >
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              addSubItem(i);
                            }}
                            className="flex gap-1 mb-3"
                          >
                            <input
                              value={subInputValue}
                              onChange={(e) => setSubInputValue(e.target.value)}
                              placeholder="Specific choice..."
                              className="flex-1 text-xs p-2 font-bold border-2 border-[#2D2D2D] rounded-lg outline-none"
                            />
                            <button
                              type="submit"
                              className="bg-[#EEB211] border-2 border-[#2D2D2D] px-2 rounded-lg"
                            >
                              <PlusIcon size={14} />
                            </button>
                          </form>
                          <div className="flex flex-wrap gap-1.5">
                            {opt.subItems.map((sub, si) => (
                              <div
                                key={si}
                                className="bg-white border-2 border-[#2D2D2D] px-2 py-1 rounded-md text-xs font-black flex items-center gap-1.5"
                              >
                                {sub}
                                <X
                                  size={12}
                                  className="text-red-400 cursor-pointer"
                                  onClick={() => removeSubItem(i, si)}
                                />
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Wheel & Interaction (Span 8) */}
          <div className="lg:col-span-8 flex flex-col items-center justify-center order-1 lg:order-2 self-center">
            <div className="relative">
              {/* Picker Indicator */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-30">
                <div className="w-14 h-14 bg-white border-4 border-[#2D2D2D] rotate-45 rounded-tl-full rounded-br-xl flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
                  <div className="w-2.5 h-2.5 bg-[#2D2D2D] rounded-full" />
                </div>
              </div>

              {/* Wheel Container */}
              <div className="w-75 h-75 sm:w-100 sm:h-100 md:w-125 md:h-125">
                <motion.div
                  animate={{ rotate: rotation }}
                  transition={{ duration: 4, ease: [0.15, 0, 0.15, 1] }}
                  className="w-full h-full rounded-full border-12 border-[#2D2D2D] shadow-[20px_20px_0px_0px_rgba(45,45,45,1)] bg-white overflow-hidden relative"
                >
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full -rotate-90"
                  >
                    {options.map((opt, i) => {
                      const angle = 360 / options.length;
                      const startAngle = i * angle;
                      const endAngle = startAngle + angle;
                      const x1 =
                        50 + 50 * Math.cos((Math.PI * startAngle) / 180);
                      const y1 =
                        50 + 50 * Math.sin((Math.PI * startAngle) / 180);
                      const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
                      const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);

                      const maxLength = options.length > 10 ? 6 : 10;
                      const displayName =
                        opt.name.length > maxLength
                          ? opt.name.substring(0, maxLength) + ".."
                          : opt.name;

                      return (
                        <g key={i}>
                          <path
                            d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                            fill={colors[i % colors.length]}
                            stroke="white"
                            strokeWidth="0.5"
                          />
                          <text
                            x="92"
                            y="50"
                            transform={`rotate(${startAngle + angle / 2}, 50, 50)`}
                            fill="white"
                            style={{
                              fontSize:
                                options.length > 12
                                  ? "2px"
                                  : options.length > 6
                                    ? "3px"
                                    : "4px",
                            }}
                            fontWeight="900"
                            textAnchor="end"
                            className="font-sans pointer-events-none uppercase"
                          >
                            {displayName}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </motion.div>
              </div>
            </div>

            <button
              onClick={spinWheel}
              disabled={isSpinning || options.length < 1}
              className="mt-16 bg-[#FF6B6B] text-white font-slackey text-2xl px-20 py-6 rounded-[32px] border-4 border-[#2D2D2D] shadow-[10px_10px_0px_0px_rgba(45,45,45,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:grayscale disabled:cursor-not-allowed"
            >
              {isSpinning ? "SPINNING..." : "CLICK TO SPIN"}
            </button>
          </div>
        </motion.div>

        {/* WINNER MODAL */}
        <AnimatePresence>
          {winner && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-md">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="bg-white border-8 border-[#2D2D2D] p-10 rounded-[48px] shadow-[24px_24px_0px_0px_rgba(45,45,45,1)] text-center max-w-sm w-full"
              >
                <h3 className="font-bold text-lg text-gray-400 mb-2 uppercase tracking-widest">
                  The Winner is
                </h3>
                <div className="font-slackey text-5xl text-[#D50F25] mb-4 leading-tight uppercase drop-shadow-sm">
                  {winner.name}
                </div>

                {winner.subItems && winner.subItems.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-4 p-5 border-4 border-dashed border-[#4ECDC4] rounded-3xl bg-[#4ECDC4]/5"
                  >
                    <div className="flex flex-wrap gap-2 justify-center">
                      {winner.subItems.map((item, idx) => (
                        <span
                          key={idx}
                          className="font-slackey text-sm text-[#2D2D2D] bg-white px-3 py-1.5 rounded-xl border-2 border-[#4ECDC4]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                <div className="flex flex-col gap-4 mt-10">
                  <button
                    onClick={() => setWinner(null)}
                    className="bg-[#4ECDC4] border-4 border-[#2D2D2D] font-slackey text-xl py-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    KEEP ENTRY
                  </button>
                  <button
                    onClick={() => {
                      removeOption(winner.index);
                      setWinner(null);
                    }}
                    className="bg-[#FF6B6B] text-white border-4 border-[#2D2D2D] font-slackey text-xl py-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    REMOVE ENTRY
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
