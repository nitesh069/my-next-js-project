"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function LifeSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen bg-[#c3b9ac]">
      
      {/* LEFT CONTENT */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-16"
      >
        <motion.h1
          variants={item}
          className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl text-[#2f3b1f] mb-6"
        >
          Live a fulfilling life.
        </motion.h1>

        <motion.p
          variants={item}
          className="text-[#2f3b1f] mb-4 max-w-md text-sm sm:text-base"
        >
          Life can be challenging—especially when you're trying to balance
          your personal and professional life.
        </motion.p>

        <motion.p
          variants={item}
          className="text-[#2f3b1f] mb-8 max-w-md text-sm sm:text-base"
        >
          It's easy to feel like you're alone in facing these challenges,
          but I want you to know that I'm here to help.
        </motion.p>

        <motion.button
          variants={item}
          className="  w-fit
  mx-auto md:mx-0
  border border-[#2f3b1f]
  px-8 py-4
  text-sm tracking-wide text-[#2f3b1f]
  hover:bg-[#2d4f35] hover:text-white
  transition-all duration-900"
        >
          GET IN TOUCH →
        </motion.button>
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative h-[50vh] sm:h-[60vh] md:h-auto"
      >
        <img
          src="/image2.png"
          alt="Life"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
}
