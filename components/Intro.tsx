"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Intro() {
  return (
    <div className="w-full flex flex-col-reverse lg:flex-row gap-14 justify-between items-center">
      <div className="flex flex-col gap-2 w-full lg:w-4/5">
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
