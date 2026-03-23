"use client";

import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const skills = [
  "HTML", "CSS", "Tailwind CSS", "JavaScript", 
  "React", "Next.js", "GSAP", "Framer Motion"
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
} satisfies import("framer-motion").Variants;

export default function About() {
  return (
    <section id="about" className="relative w-full bg-background py-32 overflow-hidden z-20">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50 dark:opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left Column: Image Area */}
          <motion.div variants={itemVariants} className="relative w-full aspect-square md:aspect-[4/5] lg:aspect-square max-w-md mx-auto lg:mx-0">
            {/* Animated Floating Frame */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-primary/30 to-transparent p-[2px] shadow-2xl backdrop-blur-sm"
            >
              <div className="w-full h-full rounded-[1.8rem] bg-card/80 border border-border/50 overflow-hidden flex flex-col items-center justify-center relative">
                 {/* Decorative elements representing code/art */}
                 <div className="absolute top-8 left-8 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
                 <div className="absolute bottom-8 right-8 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
                 <h3 className="text-5xl font-bold tracking-tighter text-foreground z-10">DP</h3>
                 <p className="text-muted-foreground mt-2 z-10 font-medium tracking-wide">Devendra Paudel</p>
                 {/* Replace this div with an actual <img src="..." /> when available */}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Text & Content */}
          <div className="flex flex-col space-y-8">
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2 text-foreground">
                About Me
              </h2>
              <p className="text-xl text-primary font-medium tracking-wide">
                Full Stack Developer
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I’m Devendra Paudel — a Full Stack Developer who loves turning ideas into interactive digital experiences.
              </p>
              <p>
                I build fast, scalable, and visually engaging web applications using technologies like React, Next.js, and Tailwind CSS. From clean layouts to smooth animations with GSAP and Framer Motion, I focus on crafting products that feel as good as they look.
              </p>
              <p>
                My goal is simple — create websites that not only work flawlessly but also leave a lasting impression.
              </p>
            </motion.div>

            {/* Skills Badges */}
            <motion.div variants={itemVariants} className="pt-4">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground/70 mb-4">
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="group relative px-4 py-2 rounded-full cursor-default"
                  >
                     <div className="absolute inset-0 bg-primary/5 rounded-full transition-colors group-hover:bg-primary/20" />
                     <div className="absolute inset-0 border border-border rounded-full group-hover:border-primary/50 transition-colors" />
                    <span className="relative text-sm font-medium text-foreground">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-6">
              <Button size="lg" className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 group">
                Download CV
                <Download className="ml-2 h-4 w-4 group-hover:-translate-y-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full hover:bg-secondary transition-all duration-300">
                Contact Me
                <Mail className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
