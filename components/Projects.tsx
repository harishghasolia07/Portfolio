"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

const projectsData = [
  {
    title: "DesignSight",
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
    title: "Creator Connect",
    description:
      "Built an AI matching platform using Next.js and Google Gemini, boosting match relevance by 80%. Designed a dual-layer algorithm combining rule-based logic and AI semantic analysis for high-accuracy results. Reduced API latency by 60% through optimized MongoDB queries and robust error handling.",
    link: "https://creator-connect-chi.vercel.app/",
    code: "https://github.com/harishghasolia07/CreatorConnect",
    previewImage: "/images/creatorconnect-preview.png",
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
    title: "Mystery Message",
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
    title: "iVideo",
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
    title: "Companion Matcher",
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
      "Next Themes",
    ],
  },
  {
    title: "Blog Nest",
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
    <div className="flex flex-col gap-4 w-full">
      <h1 className="text-2xl font-bold">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projectsToShow.map((project, index) => (
          <div
            key={index}
            className="flex flex-col border rounded-md dark:border-gray-700"
          >
            <Link href={project.link} target="_blank" rel="noopener noreferrer">
              <div className="overflow-hidden rounded-t-md cursor-pointer">
                <Image
                  src={project.previewImage}
                  alt={`${project.title} preview`}
                  width={600}
                  height={300}
                  className="object-cover transition-transform duration-300 ease-in-out hover:scale-110"
                />
              </div>
            </Link>
            <div className="flex flex-col gap-3 p-4 grow">
              <h2 className="text-xl font-bold">{project.title}</h2>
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
          </div>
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
