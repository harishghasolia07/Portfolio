import React from "react";
import { BrainCircuit, Code2, Database, Server, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Shadcn UI",
      "Redux",
      "Zod",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "FastAPI",
      "JWT",
      "OAuth",
      "NextAuth",
      "Clerk Auth",
    ],
  },
  {
    title: "Database & Cloud",
    icon: Database,
    skills: ["MongoDB", "Firebase", "Supabase", "Firestore", "GCP"],
  },
  {
    title: "AI/ML",
    icon: BrainCircuit,
    skills: ["AI Agents", "RAG", "Google Gemini", "Vertex AI", "AI Model Integration"],
  },
  {
    title: "Tools & Others",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "IntelliJ",
      "Cursor",
      "bcrypt",
      "Data Structures",
      "Algorithms",
    ],
  },
];

export const skillsData = skillGroups.flatMap((group) => group.skills);

function Skills() {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h1 className="text-2xl font-bold">Skills & Technologies</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div
              key={group.title}
              className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-transparent p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 bg-gray-100 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <h2 className="text-lg font-semibold">{group.title}</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-100 text-gray-800 text-sm font-medium px-2.5 py-1 rounded-md dark:bg-gray-800 dark:text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Skills;
