"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
      
      {/* Ambient Glowing Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-blue-400/20 dark:bg-blue-900/30 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[20%] -right-[10%] w-[40vw] h-[40vw] rounded-full bg-purple-400/20 dark:bg-purple-900/30 blur-[120px]"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-sm text-gray-900 dark:text-white">
            Hi, I'm <span className="text-blue-500">Vansh Sharma</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 font-light">
            B.Tech CSE (AI/ML) Student & Web Developer
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#projects" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-blue-500/50">
              View Projects
            </a>
            <a href="/Resume.pdf" download className="px-8 py-3 border border-gray-300 dark:border-gray-700 hover:border-blue-500 hover:text-blue-500 dark:text-white rounded-full font-medium transition-colors">
              Download CV
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}