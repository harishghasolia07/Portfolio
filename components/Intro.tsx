"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Code2 } from "lucide-react";
import { projectsData } from "./Projects";
import { skillsData } from "./Skills";

const CURRENT_YEAR = new Date().getFullYear();

const getProjectStartYear = (timeline: string): number => {
  const match = timeline.match(/\b(20\d{2})\b/);
  return match ? Number(match[1]) : CURRENT_YEAR;
};

export default function Intro() {
  const earliestProjectYear = projectsData.reduce((minYear, project) => {
    return Math.min(minYear, getProjectStartYear(project.timeline));
  }, CURRENT_YEAR);

  const yearsExperience = 1.5
  const projectsBuilt = projectsData.length;
  const technologiesCount = new Set(skillsData.map((skill) => skill.trim())).size;

  return (
    <div className="w-full flex flex-col-reverse lg:flex-row gap-14 justify-between items-center">
      <div className="flex flex-col gap-4 w-full lg:w-4/5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-sm font-semibold text-emerald-500 w-fit"
        >
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
            animate={{ opacity: [0.35, 1, 0.35], scale: [1, 1.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          Available for opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-4"
        >
          Hi! I&apos;m Harish.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base text-gray-800 dark:text-gray-300"
        >
          I&apos;m a Full Stack Developer with hands-on experience building
          responsive and scalable web applications using React.js, Next.js,
          Node.js, and MongoDB. I&apos;m proficient in converting UI components
          into code, integrating REST APIs, and optimizing performance. I enjoy
          collaborating to deploy full-stack solutions that align perfectly with
          user needs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="relative grid grid-cols-3 max-w-md pt-2"
        >
          <div className="pr-4 border-r-[0.5px] border-gray-300 dark:border-gray-700">
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{yearsExperience}+</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Years Experience</p>
          </div>
          <div className="px-4 border-r-[0.5px] border-gray-300 dark:border-gray-700">
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{projectsBuilt}+</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Projects Built</p>
          </div>
          <div className="pl-4">
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{technologiesCount}+</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Technologies</p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-center md:mb-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="group inline-block rounded-full overflow-hidden border-2 cursor-pointer w-60 h-60"
        >
          <Image
            src="/images/Profile-pic.png"
            alt="Harish"
            width={320}
            height={224}
            className="object-cover object-[50%_10%] select-none transform-gpu transition-transform duration-500 ease-in-out group-hover:scale-125 origin-center w-full h-full"
          />
        </motion.div>
      </div>
    </div>
  );
}
