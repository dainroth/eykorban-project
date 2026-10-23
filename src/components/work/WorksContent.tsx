"use client";
import { motion } from "motion/react";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "@/data/projects";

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

export default function WorksContent() {
  return (
    <section id="works" className="py-24 bg-cream px-6 min-h-screen">
      <div className="max-w-6xl mx-auto pt-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-slackey text-4xl md:text-6xl text-navy mb-4">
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
            className="bg-coral border-4 border-ink px-4 py-1 md:px-6 md:py-2 rounded-full font-slackey text-white text-sm md:text-base w-fit"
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
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
