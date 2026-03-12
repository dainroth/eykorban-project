"use client";
import { motion } from "framer-motion";
import Header from "../content/Header";
import Roadmap from "../road_map/page";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Footer from "../footer/page";

export default function AboutUsPage() {
  const roadmapRef = useRef<HTMLDivElement>(null);

  // Initialize Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const scrollToRoadmap = (e: React.MouseEvent) => {
    e.preventDefault();
    roadmapRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#fcf9f3] min-h-screen font-sans">
      <Header />
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section 1: The Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-32 text-center"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-[#e67e56] font-semibold mb-6 block">
              Support Us
            </span>
            <h2 className="font-slackey italic text-[50px] md:text-[70px] leading-tight text-[#1a2b56] mb-8">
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
            <TeamMember
              name="Van Davis"
              role="Vision & Strategy"
              img="https://scontent.fpnh20-1.fna.fbcdn.net/v/t39.30808-6/615340300_1423738906092515_8367983611118620154_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeH6yENMWFCGbR6gB16LhtwMnLIydDVn17icsjJ0NWfXuKTzay_x3F1lUxTHqRnN7zTio0wPJSTPpi_Bda0FwZ3c&_nc_ohc=qwA3W-2I_YEQ7kNvwGNCOoZ&_nc_oc=AdmgnDVQMDT00RNzBpJBHWN5yXDjbAUIJO-8pbVEPVZb4DLfGZLAQ_qtqU_GsJK2EUo&_nc_zt=23&_nc_ht=scontent.fpnh20-1.fna&_nc_gid=oLqfSXqpHgBqdkwN9l1Veg&_nc_ss=8&oh=00_Afwtgf5WGIkS_JYNNpKZu5MBi8JYH0V0UzgmUAuvR8AM2A&oe=69B712C3"
              delay={0.2}
            />
            <TeamMember
              name="Moni Rothana"
              role="Lead Web Developer"
              img="https://i.pinimg.com/736x/40/58/49/405849ee0cfa7a64fe2215b6f233ae27.jpg"
              delay={0.4}
            />
          </div>

          {/* Section 3: Call to Action */}
          <motion.div
            className="bg-white border border-gray-100 p-12 rounded-[40px] shadow-sm text-center"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-slackey italic text-[#1a2b56] mb-4">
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
        <div ref={roadmapRef} className="mt-32">
          <Roadmap />
        </div>
      </main>
      <Footer />
    </div>
  );
}

function TeamMember({
  name,
  role,
  img,
  delay,
}: {
  name: string;
  role: string;
  img: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="aspect-4/5 bg-gray-200 rounded-[30px] overflow-hidden mb-6 relative shadow-2xl">
        <div className="absolute inset-0 bg-[#e67e56]/10 group-hover:bg-transparent transition-colors duration-500" />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
        />
      </div>
      <h4 className="font-serif italic text-3xl text-[#1a2b56]">{name}</h4>
      <p className="text-[#e67e56] font-medium tracking-widest text-xs uppercase mt-2">
        {role}
      </p>
    </motion.div>
  );
}
