"use client";

import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    { title: "Project Alpha", desc: "A scrollytelling visual experience." },
    { title: "Nexus Studio", desc: "Minimalist fashion e-commerce setup." },
    { title: "Neo Banking", desc: "High conversion Fintech landing page." },
    { title: "Cyber Agency", desc: "Award winning WebGL showcase site." }
  ];

  return (
    <section id="work" className="relative w-full bg-background py-32 border-t border-border z-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 tracking-tighter text-foreground">
          Selected Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Glassmorphism backdrop */}
              <div className="absolute inset-0 bg-foreground/[0.03] backdrop-blur-md border border-border/10 rounded-2xl transition-all duration-500 group-hover:bg-foreground/[0.08]" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                 {/* Subtle inner glow on hover */}
                 <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-foreground/20 via-transparent to-transparent pointer-events-none" />
                 
                <h3 className="text-2xl font-semibold text-foreground mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
