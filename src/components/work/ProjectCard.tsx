"use client";
import { motion } from "motion/react";
import { ArrowBigRightDash } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -12, scale: 1.02 }}
      className="group relative bg-white border-4 border-ink rounded-[32px] overflow-hidden shadow-[10px_10px_0px_0px_rgba(45,45,45,1)] hover:shadow-[20px_20px_0px_0px_rgba(45,45,45,1)] transition-all duration-300"
    >
      <Link
        href={project.link}
        target={project.link.startsWith("http") ? "_blank" : "_self"}
      >
        {/* Image Container */}
        <div className="h-56 md:h-72 bg-gray-100 border-b-4 border-ink relative overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          {/* Tags */}
          <div className="absolute top-4 left-4 flex gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-white border-2 border-ink px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-slackey text-2xl md:text-3xl text-navy">
              {project.title}
            </h3>
            <div
              style={{ backgroundColor: project.color }}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-ink flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            >
              <ArrowBigRightDash className="text-navy w-5 h-5 md:w-6 md:h-6" />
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
