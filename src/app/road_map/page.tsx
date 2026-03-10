"use client";
import { motion } from "framer-motion";

const roadmapItems = [
  {
    status: "Completed",
    date: "March 2026",
    title: "Project Foundation",
    desc: "Next.js & Supabase infrastructure set up with real-time wheel physics.",
    color: "#4CAF50",
  },
  {
    status: "In Progress",
    date: "April 2026",
    title: "Global Leaderboards",
    desc: "Implementing a 'Most Spun' dashboard using Supabase real-time subscriptions.",
    color: "#e67e56",
  },
  {
    status: "Coming Soon",
    date: "June 2026",
    title: "Mobile App Wrapper",
    desc: "Creating a PWA experience for seamless mobile spinning.",
    color: "#9ca3af",
  },
];

export default function Roadmap() {
  return (
    <section className="py-20 bg-[#FFF9E6]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="font-slackey text-4xl md:text-5xl text-[#2D2D2D] text-center mb-16">
          Our Roadmap
        </h2>

        <div className="relative border-l-4 border-[#2D2D2D]/10 ml-6 md:ml-12">
          {roadmapItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-16 pl-10"
            >
              {/* The Dot */}
              <div className="absolute top-2 -left-[14px] w-6 h-6 rounded-full bg-[#4ECDC4] border-4 border-[#2D2D2D] shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]" />

              <div className="bg-white p-8 rounded-[30px] border-4 border-[#2D2D2D] shadow-[8px_8px_0px_0px_rgba(45,45,45,1)]">
                <div className="flex justify-between items-start mb-4">
                  <span
                    className="font-slackey text-[12px] px-4 py-1 rounded-full border-2 border-[#2D2D2D]"
                    style={{
                      backgroundColor: item.color + "20",
                      color: item.color,
                    }}
                  >
                    {item.status}
                  </span>
                  <p className="text-[#2D2D2D]/40 text-xs font-bold">
                    {item.date}
                  </p>
                </div>

                <h3 className="font-slackey text-2xl text-[#2D2D2D] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
