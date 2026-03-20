/* eslint-disable @next/next/no-img-element */
"use client";
import { motion } from "framer-motion";
import { ArrowBigRightDash } from "lucide-react";
import Link from "next/link";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

const PROJECTS = [
  {
    title: "Loffy Store",
    description:
      "Our partner store for aesthetic stationery and lifestyle goods.",
    tags: ["Top-Up", "Partner"],
    color: "#4ECDC4",
    link: "https://loffystore.com/",
    image: "/assets/loffy.png",
  },
];

// Animation variants for the container
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Cards will pop in one after another
    },
  },
};

export default function Works() {
  return (
    <>
      <Header />
      <section id="works" className="py-24 bg-[#fcf9f3] px-6 min-h-screen">
        <div className="max-w-6xl mx-auto pt-10">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="font-slackey text-4xl md:text-6xl text-[#1a2b56] mb-4">
                Featured Works
              </h2>
              <p className="text-gray-600 font-bold max-w-md">
                A collection of projects we&apos;ve built and friends we
                collaborate with.
              </p>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1, rotate: -3 }}
              viewport={{ once: true }}
              className="bg-[#FF6B6B] border-4 border-[#2D2D2D] px-4 py-1 md:px-6 md:py-2 rounded-full font-slackey text-white text-sm md:text-base w-fit"
            >
              CHECK THEM OUT!
            </motion.div>
          </div>

          {/* Responsive Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center gap-10 md:gap-12"
          >
            {PROJECTS.map((project, idx) => (
              <ProjectCard key={idx} project={project} />
            ))}
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ProjectCard({ project }: { project: any }) {
  return (
    <motion.div
      //   variants={cardVariants}
      whileHover={{ y: -12, scale: 1.02 }}
      className="group relative bg-white border-4 border-[#2D2D2D] rounded-[32px] overflow-hidden shadow-[10px_10px_0px_0px_rgba(45,45,45,1)] hover:shadow-[20px_20px_0px_0px_rgba(45,45,45,1)] transition-all duration-300"
    >
      <Link
        href={project.link}
        target={project.link.startsWith("http") ? "_blank" : "_self"}
      >
        {/* Image Container */}
        <div className="h-56 md:h-72 bg-gray-100 border-b-4 border-[#2D2D2D] relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          {/* Tags */}
          <div className="absolute top-4 left-4 flex gap-2">
            {project.tags.map((tag: string) => (
              <span
                key={tag}
                className="bg-white border-2 border-[#2D2D2D] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-slackey text-2xl md:text-3xl text-[#1a2b56]">
              {project.title}
            </h3>
            <div
              style={{ backgroundColor: project.color }}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-[#2D2D2D] flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            >
              <ArrowBigRightDash className="text-[#1a2b56] w-5 h-5 md:w-6 md:h-6" />
            </div>
          </div>
          <p className="text-gray-500 text-sm md:text-base font-medium leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
