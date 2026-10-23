"use client";
import { motion } from "motion/react";
import type { Entry } from "./types";
import { WHEEL_COLORS, WHEEL_SPIN_EASE, WHEEL_SPIN_SECONDS } from "./constants";

export default function Wheel({
  entries,
  rotation,
}: {
  entries: Entry[];
  rotation: number;
}) {
  const sliceDeg = 360 / entries.length;
  const maxLength = entries.length > 10 ? 6 : 10;
  const fontSize =
    entries.length > 12 ? "2px" : entries.length > 6 ? "3px" : "4px";

  return (
    <div className="relative">
      {/* Picker Indicator */}
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-30">
        <div className="w-14 h-14 bg-white border-4 border-ink rotate-45 rounded-tl-full rounded-br-xl flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
          <div className="w-2.5 h-2.5 bg-ink rounded-full" />
        </div>
      </div>

      {/* Wheel Container */}
      <div className="w-75 h-75 sm:w-100 sm:h-100 md:w-125 md:h-125">
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ duration: WHEEL_SPIN_SECONDS, ease: WHEEL_SPIN_EASE }}
          className="w-full h-full rounded-full border-12 border-ink shadow-[20px_20px_0px_0px_rgba(45,45,45,1)] bg-white overflow-hidden relative"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            {entries.map((entry, i) => {
              const startAngle = i * sliceDeg;
              const endAngle = startAngle + sliceDeg;
              const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
              const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
              const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
              const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);

              const displayName =
                entry.name.length > maxLength
                  ? entry.name.substring(0, maxLength) + ".."
                  : entry.name;

              const fill = WHEEL_COLORS[i % WHEEL_COLORS.length];

              return (
                <g key={i}>
                  {/* An arc whose start and end points match draws nothing, so one entry is a full circle */}
                  {entries.length === 1 ? (
                    <circle cx="50" cy="50" r="50" fill={fill} />
                  ) : (
                    <path
                      d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                      fill={fill}
                      stroke="white"
                      strokeWidth="0.5"
                    />
                  )}
                  <text
                    x="92"
                    y="50"
                    transform={`rotate(${startAngle + sliceDeg / 2}, 50, 50)`}
                    fill="white"
                    style={{ fontSize }}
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
  );
}
