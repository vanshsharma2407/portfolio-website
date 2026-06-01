"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">About Me</h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-16"></div>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 space-y-6 text-lg text-gray-600 dark:text-gray-300"
        >
          <p>
            I am a passionate B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning, currently studying at Hi-Tech Institute of Engineering and Technology.
          </p>
          <p>
            With hands-on experience as a Web Developer Intern, I specialize in blending technical expertise in Python, React, and modern web frameworks to create intelligent, responsive, and performant applications that solve real-world problems.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-6">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
              <h4 className="text-3xl font-bold text-blue-500 mb-1">10+</h4>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Projects Completed</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
              <h4 className="text-3xl font-bold text-purple-500 mb-1">100%</h4>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Dedication</p>
            </div>
          </div>
        </motion.div>

        {/* Profile Image Container */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 w-full max-w-md mx-auto"
        >
          <div className="relative aspect-square rounded-2xl overflow-hidden border-4 border-gray-50 dark:border-gray-800 shadow-2xl">
            <img 
              src="/profile.jpg"  // <-- Make sure this matches your exact file name!
              alt="My Profile" 
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://via.placeholder.com/600x600?text=Image+Not+Found";
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}