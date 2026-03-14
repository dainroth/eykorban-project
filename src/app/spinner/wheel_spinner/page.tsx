/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderEdit, X, XIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import confetti from "canvas-confetti";
import Header from "../../content/Header";
import Footer from "../../footer/page";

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

  //  Handlers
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
    const spinDegrees = 1800 + Math.random() * 360;
    const newRotation = rotation + spinDegrees;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const actualDeg = newRotation % 360;
      const sliceDeg = 360 / options.length;
      const winnerIndex =
        Math.floor((360 - actualDeg) / sliceDeg) % options.length;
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

        {/* Mode Toggle */}
        <div className="flex gap-2 mb-8 bg-white border-4 border-[#2D2D2D] rounded-2xl p-2 shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
          <div className="bg-[#4ECDC4] text-[#2D2D2D] font-slackey px-6 py-2 rounded-xl">
            Wheel
          </div>
          <Link
            href="/spinner/VerticalWheel"
            className="bg-white text-[#2D2D2D] font-slackey px-6 py-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            Slot
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center w-full max-w-7xl"
        >
          {/* LEFT: Entry List */}
          <div className="w-full max-w-sm order-2 lg:order-1">
            <h2 className="font-slackey text-3xl mb-6 text-[#2D2D2D]">
              Entries ({options.length})
            </h2>
            <form onSubmit={addOption} className="flex gap-2 mb-6">
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add name..."
                className="flex-1 px-4 py-3 bg-white border-4 border-[#2D2D2D] rounded-xl font-bold outline-none shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]"
              />
              <button
                type="submit"
                className="bg-[#4ECDC4] border-4 border-[#2D2D2D] px-6 rounded-xl font-slackey shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] active:translate-y-1 active:shadow-none transition-all"
              >
                ADD
              </button>
            </form>

            <div className="bg-white border-4 border-[#2D2D2D] rounded-2xl p-2 max-h-96 overflow-y-auto shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              {options.length === 0 && (
                <p className="text-gray-400 p-4 text-center font-bold">
                  No entries yet!
                </p>
              )}
              {options.map((opt, i) => (
                <div
                  key={i}
                  className="border-b-2 border-gray-100 last:border-0 p-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[20px] text-[#2D2D2D]">
                      {opt.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setEditingIndex(editingIndex === i ? null : i)
                        }
                        className="text-[#4ECDC4] cursor-pointer hover:scale-110 transition-transform"
                      >
                        <FolderEdit size={20} />
                      </button>
                      <button
                        onClick={() => removeOption(i)}
                        className="text-red-500 font-black px-2 cursor-pointer"
                      >
                        <XIcon />
                      </button>
                    </div>
                  </div>

                  {/* Sub-item Input Area */}
                  <AnimatePresence>
                    {editingIndex === i && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden mt-2 bg-gray-50 rounded-lg p-2"
                      >
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            addSubItem(i);
                          }}
                          className="flex gap-1 mb-2"
                        >
                          <input
                            value={subInputValue}
                            onChange={(e) => setSubInputValue(e.target.value)}
                            placeholder="Specific choice..."
                            className="flex-1 text-sm p-1 font-semibold border-2 border-[#2D2D2D] rounded outline-none"
                          />
                          <button
                            type="submit"
                            className="bg-[#EEB211] border-2 border-[#2D2D2D] px-2 rounded text-xs font-bold cursor-pointer"
                          >
                            <PlusIcon size={14} />
                          </button>
                        </form>
                        <div className="flex flex-wrap gap-1">
                          {opt.subItems.map((sub, si) => (
                            <div
                              key={si}
                              className="bg-white border border-[#2D2D2D] px-2 py-0.5 rounded text-[14px] font-bold flex items-center gap-1"
                            >
                              {sub}{" "}
                              <X
                                size={14}
                                className="text-red-400  cursor-pointer"
                                onClick={() => removeSubItem(i, si)}
                              />
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Wheel */}
          <div className="relative order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-[320px] h-80 md:w-125 md:h-125">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-30">
                <div className="w-12 h-12 bg-white border-4 border-[#2D2D2D] rotate-45 rounded-tl-full rounded-br-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#2D2D2D] rounded-full" />
                </div>
              </div>
              <motion.div
                animate={{ rotate: rotation }}
                transition={{ duration: 4, ease: [0.15, 0, 0.15, 1] }}
                className="w-full h-full rounded-full border-12 border-[#2D2D2D] shadow-[15px_15px_0px_0px_rgba(45,45,45,1)] bg-white overflow-hidden relative"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  {options.map((opt, i) => {
                    const angle = 360 / options.length;
                    const startAngle = i * angle;
                    const endAngle = startAngle + angle;
                    const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
                    const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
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
                          {opt.name.toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                </svg>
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
                <div className="font-slackey text-4xl text-[#D50F25] mb-2 leading-tight uppercase">
                  {winner.name}
                </div>

                {/* THIS IS THE SUB-ITEM REVEAL */}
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
                    className="bg-[#4ECDC4] border-4 border-[#2D2D2D] font-slackey text-xl py-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 hover:shadow-none transition-all"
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
