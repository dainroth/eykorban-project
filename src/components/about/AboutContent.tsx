"use client";
import { motion } from "motion/react";
import { useRef } from "react";
import Roadmap from "./Roadmap";
import TeamMemberCard from "./TeamMemberCard";
import { TEAM } from "@/data/team";

export default function AboutContent() {
  const roadmapRef = useRef<HTMLDivElement>(null);

  const scrollToRoadmap = (e: React.MouseEvent) => {
    e.preventDefault();
    roadmapRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-cream min-h-screen font-sans">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section 1: The Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-32 text-center"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-tangerine font-semibold mb-6 block">
              Support Us
            </span>
            <h2 className="font-slackey italic text-[50px] md:text-[70px] leading-tight text-navy mb-8">
              Making hard choices <br /> a little easier.
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              I’m working on an exciting app that helps people solve everyday
              decisions. Building this requires resources, and that’s where you
              come in.
            </p>
          </motion.div>

          {/* Section 2: The Team */}
          <div className="grid md:grid-cols-2 gap-12 mb-32">
            {TEAM.map((member, i) => (
              <TeamMemberCard
                key={member.name}
                member={member}
                delay={0.2 * (i + 1)}
              />
            ))}
          </div>

          {/* Section 3: Call to Action */}
          <motion.div
            className="bg-white border border-gray-100 p-12 rounded-[40px] shadow-sm text-center"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-slackey italic text-navy mb-4">
              Every view counts.
            </h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              You can support development simply by watching my live streams on
              YouTube. It helps us hire more talent and build faster.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://www.youtube.com/@LyVisss"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ff0000] text-white px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition-all"
              >
                Watch on YouTube
              </a>
              <button
                onClick={scrollToRoadmap}
                className="border border-gray-200 px-8 py-3 rounded-full font-medium hover:bg-gray-50 transition-all"
              >
                Check our Roadmap
              </button>
            </div>
          </motion.div>
        </div>

        {/* Anchor for the Roadmap section */}
        <div id="roadmap" ref={roadmapRef} className="mt-32 scroll-mt-20">
          <Roadmap />
        </div>
      </main>
    </div>
  );
}
