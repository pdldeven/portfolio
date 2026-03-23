"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Section 1: 0% scroll
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  // Section 2: 30% scroll
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.5], [100, -100]);

  // Section 3: 60% scroll
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.8], [100, -100]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="relative h-full w-full max-w-7xl mx-auto px-6">
        {/* Section 1 */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex items-center justify-center text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
            Devendra Poudel <br />
            <span className="text-zinc-400">Creative Developer</span>
          </h1>
        </motion.div>

        {/* Section 2 */}
        <motion.div
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-y-0 left-0 flex items-center justify-start text-left w-full md:w-1/2 px-6"
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white drop-shadow-md">
            I build digital experiences.
          </h2>
        </motion.div>

        {/* Section 3 */}
        <motion.div
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-y-0 right-0 flex items-center justify-end text-right w-full md:w-1/2 px-6"
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white drop-shadow-md">
            Bridging design and engineering.
          </h2>
        </motion.div>
      </div>
    </div>
  );
}
