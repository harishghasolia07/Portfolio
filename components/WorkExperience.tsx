import React from "react";

interface WorkExperienceItem {
  startDate: string;
  endDate?: string;
  companyName: string;
  companyLogo?: string;
  jobTitle: string;
  description: string[];
  companyLink?: string;
}

const workExperienceData: WorkExperienceItem[] = [
  {
    startDate: "February 2025",
    endDate: "Present",
    companyName: "Snapmydesign",
    jobTitle: "Full Stack Development Intern",
    description: [
      "Developed and integrated AI-powered product photography tools using Next.js, Tailwind CSS, and TypeScript.",
      "Built features like AI Photoshoot, Try-On, and Cloth Extractor, video generation, enhancing user interaction and e-commerce capabilities.",
      "Designed and consumed REST APIs using FastAPI and Firebase to ensure smooth frontend-backend communication.",
      "Collaborated with the team to implement new features and streamline deployment on AWS.",
    ],
  },
  {
    startDate: "September 2024",
    endDate: "February 2025",
    companyName: "CvSwitch",
    jobTitle: "Full Stack Development Intern",
    description: [
      "Built and optimized resume creation, editing, and job-specific tailoring features using Next.js and Tailwind CSS.",
      "Integrated frontend with Python/Firebase APIs to enable smooth user interactions and data management.",
      "Enhanced UI responsiveness and reduced rendering time by applying efficient React hooks and modular components.",
      "Collaborated with backend team to ensure seamless API rollout and testing.",
    ],
  },
  {
    startDate: "September 2024",
    endDate: "December 2024",
    companyName: "IIT Delhi",
    jobTitle: "Frontend Development Intern",
    description: [
      "Developed reusable UI components in React.js for real-time eye-gaze and emotion-tracking system.",
      "Refactored code to reduce re-renders and improve performance by 15%.",
      "Ensured accessibility and compliance with modern web development standards.",
    ],
  },
];

const WorkExperience: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 w-full -z-10">
      <h1 className="text-2xl font-bold">Work Experience</h1>

      <ol className="relative border-s border-gray-200 dark:border-gray-700">
        {workExperienceData.map((item, index) => (
          <li
            key={index}
            className={`mb-10 ms-4 ${index === workExperienceData.length - 1 ? "mb-0" : ""
              }`}
          >
            <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
            <time className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
              {item.startDate} - {item.endDate || "Present"}
            </time>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {item.jobTitle} at {item.companyName}
            </h3>
            <div className="mb-4 text-base font-normal text-gray-700 dark:text-gray-400">
              <ul>
                {item.description.map((desc, index) => (
                  <li key={index}>{desc}</li>
                ))}
              </ul>
            </div>
            {item.companyLink && (
              <a
                href={item.companyLink}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 hover:text-blue-700 focus:ring-4 focus:outline-none focus:ring-gray-100 focus:text-blue-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-gray-700"
              >
                Learn more{" "}
                <svg
                  className="w-3 h-3 ms-2 rtl:rotate-180"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 5h12m0 0L9 1m4 4L9 9"
                  />
                </svg>
              </a>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default WorkExperience;
