"use client";
import { motion } from "motion/react";
import Image from "next/image";
import type { TeamMember } from "@/data/team";

export default function TeamMemberCard({
  member,
  delay,
}: {
  member: TeamMember;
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
        <Image
          src={member.img}
          alt={member.name}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-tangerine/10 group-hover:bg-transparent transition-colors duration-500" />
      </div>
      <h4 className="font-serif italic text-3xl text-navy">
        {member.name}
      </h4>
      <p className="text-tangerine font-medium tracking-widest text-xs uppercase mt-2">
        {member.role}
      </p>
    </motion.div>
  );
}
