"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Wheel from "@/components/spinner/Wheel";
import { getLandingRotation } from "@/components/spinner/wheelMath";
import { WHEEL_SPIN_SECONDS } from "@/components/spinner/constants";
import type { Entry } from "@/components/spinner/types";

const DEMO_ENTRIES: Entry[] = [
  "Lok Lak",
  "Noodles",
  "Pizza",
  "Bai Sach",
  "Burger",
  "Sushi",
].map((name) => ({ name, subItems: [] }));

const MARQUEE = [
  "What to eat?",
  "Where to go?",
  "Who pays?",
  "Movie night pick",
  "Weekend plans",
  "Coffee or tea?",
  "Who goes first?",
];

const PERKS = ["No sign-up", "Saves your list", "100% random"];

const HARD_SHADOW = "shadow-[6px_6px_0px_0px_rgba(45,45,45,1)]";

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 0.1 * i,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const spinTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const spin = () => {
    if (isSpinning) return;
    const winnerIndex = Math.floor(Math.random() * DEMO_ENTRIES.length);
    setIsSpinning(true);
    setResult(null);
    setRotation(getLandingRotation(rotation, DEMO_ENTRIES.length, winnerIndex));
    spinTimeout.current = setTimeout(() => {
      setIsSpinning(false);
      setResult(DEMO_ENTRIES[winnerIndex].name);
    }, WHEEL_SPIN_SECONDS * 1000);
  };

  // Give the wheel one spin on arrival so the page feels alive
  useEffect(() => {
    const intro = reduceMotion ? undefined : setTimeout(spin, 700);
    return () => {
      clearTimeout(intro);
      clearTimeout(spinTimeout.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollToSpinner = () => {
    document
      .getElementById("spinner")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden bg-cream text-ink">
      {/* Dot grid backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(var(--color-ink)_1.5px,transparent_1.5px)] bg-size-[24px_24px]"
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 lg:pt-36 lg:pb-24 grid lg:grid-cols-[1.1fr_1fr] gap-20 lg:gap-8 items-center min-h-[calc(100svh-68px)]">
        {/* LEFT: copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ type: "spring", delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-sun border-[3px] border-ink rounded-full px-4 py-1.5 font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]"
          >
            <Sparkles size={14} strokeWidth={3} />A decision maker
          </motion.span>

          <h1 className="mt-8 font-slackey text-navy leading-[0.95] text-[clamp(3rem,8vw,6.5rem)]">
            {["Tv na &", "yum ey", "kor ban"].map((line, i) => (
              <motion.span
                key={line}
                custom={i}
                variants={lineVariants}
                initial="hidden"
                animate="visible"
                className="block"
              >
                {line}
                {i === 1 && (
                  <motion.span
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: -4 }}
                    transition={{ type: "spring", delay: 0.6 }}
                    className={`inline-block align-middle ml-4 bg-coral text-white text-[0.32em] leading-none px-4 py-2.5 rounded-2xl border-4 border-ink ${HARD_SHADOW}`}
                  >
                    for you
                  </motion.span>
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-lg md:text-xl text-ink/70 font-medium max-w-md leading-relaxed"
          >
            Can&apos;t decide where to go or what to eat? Drop in your options,
            spin the wheel or pull the lever, and let fate pick for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToSpinner}
              className={`group inline-flex items-center gap-3 bg-coral text-white font-slackey text-xl px-8 py-4 rounded-2xl border-4 border-ink cursor-pointer ${HARD_SHADOW} hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(45,45,45,1)] active:shadow-none transition-all`}
            >
              Let&apos;s play
              <ArrowRight
                strokeWidth={3}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <Link
              href="/spinner/slot"
              className={`inline-flex items-center bg-white text-ink font-slackey text-xl px-8 py-4 rounded-2xl border-4 border-ink ${HARD_SHADOW} hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(45,45,45,1)] active:shadow-none transition-all`}
            >
              Pull the lever
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-ink/70"
          >
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-mint border-2 border-ink flex items-center justify-center text-ink">
                  <Check size={12} strokeWidth={4} />
                </span>
                {perk}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* RIGHT: live demo wheel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.9, delay: 0.2 }}
          className="relative flex justify-center pt-8 lg:pt-0"
        >
          <button
            type="button"
            onClick={spin}
            aria-label="Spin the demo wheel"
            className="rounded-full cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-8 focus-visible:outline-navy"
          >
            <Wheel entries={DEMO_ENTRIES} rotation={rotation} />
          </button>

          {/* Floating question stickers */}
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className={`hidden sm:block absolute top-4 -left-2 lg:-left-6 bg-mint font-slackey px-4 py-2 rounded-xl border-4 border-ink -rotate-6 ${HARD_SHADOW}`}
          >
            Who pays?
          </motion.div>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className={`hidden sm:block absolute top-1/3 -right-2 lg:-right-4 bg-sun font-slackey px-4 py-2 rounded-xl border-4 border-ink rotate-6 ${HARD_SHADOW}`}
          >
            Where to?
          </motion.div>

          {/* Result bubble */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-30">
            <AnimatePresence mode="wait">
              <motion.div
                key={isSpinning ? "spinning" : (result ?? "idle")}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                className={`whitespace-nowrap bg-white font-slackey text-lg px-5 py-2 rounded-2xl border-4 border-ink ${HARD_SHADOW}`}
                aria-live="polite"
              >
                {isSpinning
                  ? "Spinning..."
                  : result
                    ? `Today: ${result}!`
                    : "Tap the wheel!"}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Marquee strip */}
      <div
        aria-hidden
        className="relative border-y-4 border-ink bg-ink text-cream overflow-hidden py-4"
      >
        <motion.div
          className="flex w-max"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {[...MARQUEE, ...MARQUEE].map((text, i) => (
            <span
              key={i}
              className="flex items-center font-slackey text-xl md:text-2xl whitespace-nowrap px-6"
            >
              {text}
              <span className="ml-12 inline-block w-3 h-3 bg-sun rounded-full" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
