"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { ChevronDown, ChevronUp, ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

export const projectsData = [
  {
    title: "CODConfirm AI",
    timeline: "Mar 2026 - Apr 2026",
    description:
      "Built an AI-powered COD order confirmation platform for e-commerce teams, automating Hindi/Hinglish voice calls with Bolna AI to validate customer intent. Added secure multi-user access with Clerk and strict per-user data isolation across APIs and webhooks. Created a real-time ops dashboard with live polling, batch call triggering, and analytics for confirmation rates and estimated RTO savings.",
    link: "https://order-confirmation-voice-agent.vercel.app/",
    code: "https://github.com/harishghasolia07/Order-Confirmation-Voice-Agent",
    previewImage: "/images/CODConfirmAI.png",
    technologies: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Clerk Auth",
      "Bolna AI API",
      "SWR",
      "React Hook Form",
      "Zod",
      "shadcn/ui",
      "Vercel"
    ],
  },
  {
    title: "DocuMind",
    timeline: "Jan 2026 - Mar 2026",
    description:
      "Built a production-ready RAG application with secure multi-user authentication using Clerk. Implemented document processing with intelligent chunking, OpenAI embeddings, and semantic vector search via Supabase pgvector. Designed a modern ChatGPT-style interface allowing users to query private knowledge bases with automatic chat saving and strict data isolation.",
    link: "https://docu-mind-mu.vercel.app/",
    code: "https://github.com/harishghasolia07/DocuMind",
    previewImage: "/images/DocuMind.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "OpenAI API",
      "Clerk Auth",
      "Zod"
    ],
  },
  {
    title: "Creator Connect",
    timeline: "Jul 2025 - Sep 2025",
    description:
      "Built an AI matching platform using Next.js and Google Gemini, boosting match relevance by 80%. Designed a dual-layer algorithm combining rule-based logic and AI semantic analysis for high-accuracy results. Reduced API latency by 60% through optimized MongoDB queries and robust error handling.",
    link: "https://creator-connect-chi.vercel.app/",
    code: "https://github.com/harishghasolia07/CreatorConnect",
    previewImage: "/images/creatorconnect-preview1.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Google Gemini AI",
      "Tailwind CSS",
      "Zod",
      "TypeScript",
    ],
  },
  {
    title: "DesignSight",
    timeline: "Sep 2025 - Nov 2025",
    description:
      "Built an AI-powered design feedback platform using Next.js and Google Gemini API, providing intelligent role-based analysis on design images. Implemented visual overlay system with precise coordinate positioning and threaded commenting. Added export functionality with Docker containerization for seamless deployment.",
    link: "https://designsight.vercel.app/",
    code: "https://github.com/harishghasolia07/Designsight",
    previewImage: "/images/DesignSight.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Google Gemini AI",
      "Docker",
      "Puppeteer",
      "Tailwind CSS",
      "Mongoose",
      "JWT",
      "Clerk Auth",
      "Sharp",
      "Zod"
    ],
  },
  {
    title: "Careers Page Builder",
    timeline: "Oct 2025 - Nov 2025",
    description:
      "Full-stack SaaS platform for companies to create branded careers pages with drag-and-drop editor. Features role-based auth, real-time preview, job filtering, and optimized MongoDB queries for fast search across location, department, and job type.",
    link: "https://careers-page-builder-two.vercel.app/",
    code: "https://github.com/harishghasolia07/Careers-Page-Builder",
    previewImage: "/images/CareersPageBuilder.png",
    technologies: [
      "Next.js 15",
      "TypeScript",
      "MongoDB Atlas",
      "Clerk Auth",
      "Tailwind CSS",
      "shadcn/ui",
      "@dnd-kit",
      "React Hook Form",
      "Zod",
      "Lucide React",
      "Sonner",
      "Vercel"
    ],
  },
  {
    title: "iVideo",
    timeline: "March 2025 - Sep 2025",
    description: "Built an video or reels uploading and sharing platform using Next.js and Tailwind CSS. Implemented user authentication with NextAuth and optimized performance with server-side rendering.",
    link: "https://i-video-eight.vercel.app/",
    code: "https://github.com/harishghasolia07/iVideo",
    previewImage: "/images/iVideo.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "NextAuth",
      "MongoDB",
      "Mongoose",
      "Axios",
      "Tailwind CSS",
      "React Hook Form",
      "ImageKit",
      "bcryptjs",
    ],
  },
  {
    title: "Mystery Message",
    timeline: "Aug 2024 - Sep 2024",
    description:
      "Developed anonymous feedback platform with OTP authentication using Resend API and NextAuth. Integrated ChatGPT API to enhance UX with smart message suggestions. Improved UI interaction by 30% using Shadcn UI and React hooks.",
    link: "https://mystery-message-sigma.vercel.app/",
    code: "https://github.com/harishghasolia07/MystiMessage",
    previewImage: "/images/mysterymessage-preview.png",
    technologies: [
      "Next.js",
      "MongoDB",
      "Tailwind CSS",
      "ChatGPT API",
      "Resend API",
      "NextAuth",
      "TypeScript",
      "Zod",
      "Shadcn UI",
    ],
  },
  {
    title: "Companion Matcher",
    timeline: "Jan 2023 - Feb 2023",
    description:
      "Created a platform where people can connect with other persons who have similar interests using React and MongoDB.",
    link: "https://companion-matcher.vercel.app/",
    code: "https://github.com/harishghasolia07/CompanionMatcher",
    previewImage: "/images/CompanionMatcher.png",
    technologies: [
      "Vite",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lucide React",
      "ESLint",
      "PostCSS",
      "Autoprefixer",
    ],
  },
  {
    title: "FitMuscle",
    timeline: "Nov 2022 - Dec 2022",
    description:
      "Developed a platform where users can get their personalized workout and diet plans by interacting with AI via voice. I have using Next.js and Convex. Integrated Google Gemini AI for personalized recommendations and Clerk for secure authentication.",
    link: "https://fit-muscle-swart.vercel.app/",
    code: "https://github.com/harishghasolia07/FitMuscle",
    previewImage: "/images/FitMuscle.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Clerk Auth",
      "Google Gemini AI",
      "Convex",
      "Tailwind CSS",
      "Radix UI",
      "Lucide React",
    ],
  },
  {
    title: "WealthWise",
    timeline: "Sep 2022 - Oct 2022",
    description:
      "Built an platform where users can manage their finances, track expenses with a good looking dashboard where user can see their monthly income, expenses, net income and total transactions etc.",
    link: "https://wealth-wise-eta.vercel.app/",
    code: "https://github.com/harishghasolia07/WealthWise",
    previewImage: "/images/WealthWise.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Radix UI",
      "React Hook Form",
      "Zod",
      "Clerk Auth",
      "Next Themes",
    ],
  },
  {
    title: "Blog Nest",
    timeline: "July 2022 - Aug 2022",
    description:
      "Developed a platform where user can post their blogs and can read other blogs. User can also like and comment on the others blogs.",
    link: "https://blog-app-1-iwjm.onrender.com/",
    code: "https://github.com/harishghasolia07/Blog-App",
    previewImage: "/images/blog.png",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "bcrypt",
      "Multer",
      "CORS",
      "Cookie Parser",
    ],
  },
  {
    title: "Notes Hub",
    timeline: "May 2022 - June 2022",
    description:
      "Built a platform where students can upload their notes in pdf format and can share them with others also.",
    link: "#",
    code: "https://github.com/harishghasolia07/Notes-Hub",
    previewImage: "/images/NotesApp.png",
    technologies: [
      "React",
      "Redux",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
      "Cloudinary",
      "Multer",
      "bcrypt",
    ],
  },
];

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const projectsToShow = showAll ? projectsData : projectsData.slice(0, 4);

  return (
    <div id="projects" className="flex flex-col gap-4 w-full">
      <h1 className="text-2xl font-bold">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projectsToShow.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col group border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900/50 shadow-sm hover:shadow-2xl hover:shadow-gray-200/80 dark:hover:shadow-gray-900/50 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
          >
            <Link href={project.link} target="_blank" rel="noopener noreferrer">
              <div className="overflow-hidden cursor-pointer relative">
                <Image
                  src={project.previewImage}
                  alt={`${project.title} preview`}
                  width={600}
                  height={300}
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
            <div className="flex flex-col gap-3 p-4 grow">
              <div className="flex justify-between items-start gap-2">
                <h2 className="text-xl font-bold">{project.title}</h2>
                {project.timeline && (
                  <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-md whitespace-nowrap">
                    {project.timeline}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-[4px]">
                {project.technologies.map((technology, index) => (
                  <span
                    key={index}
                    className="bg-slate-100 text-gray-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 mt-auto">
                <Link href={project.link} target="_blank" rel="noopener noreferrer">
                  <Button variant="default">View</Button>
                </Link>
                <Link href={project.code} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline">Code</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {projectsData.length > 4 && (
        <div className="flex justify-center mt-4">
          <Button
            variant="outline"
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2"
          >
            {showAll ? (
              <>
                Show Less
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Show All Projects
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}

export default Projects;
