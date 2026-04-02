import React from "react";

const skillsData = [
  "Data Structures",
  "Algorithms",
  "TypeScript",
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Shadcn UI",
  "Node.js",
  "Express.js",
  "REST APIs",
  "FastAPI",
  "JWT",
  "OAuth",
  "NextAuth",
  "Clerk Auth",
  "MongoDB",
  "Firebase",
  "Supabase",
  "Firestore",
  "GCP",
  "Git",
  "GitHub",
  "Postman",
  "VS Code",
  "IntelliJ",
  "Cursor",
  "Redux",
  "Zod",
  "bcrypt",
  "AI Agents",
  "RAG",
  "Google Gemini",
  "Vertex AI",
  "AI Model Integration",
];

function Skills() {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h1 className="text-2xl font-bold">Skills</h1>
      <div className="flex flex-wrap gap-2">
        {skillsData.map((skill, index) => (
          <span
            key={index}
            className="bg-gray-500 text-gray-100 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;
