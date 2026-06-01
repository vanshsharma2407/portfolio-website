"use client";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "Drugs Interaction Checker",
    description: "A healthcare-focused application designed to help users identify potential interactions between multiple medications, enhancing overall medication safety and patient awareness.",
    tech: ["Python", "Machine Learning", "JavaScript"],
    github: "#",
    live: "#",
    image: "/drug-checker.png" // <-- Make sure this matches your exact file name!
  },
  {
    title: "Waste Food Utilization",
    description: "An efficient system focusing on reducing food wastage by redistributing surplus food to those in need and converting inedible waste into useful resources to promote sustainability.",
    tech: ["HTML/CSS", "Python", "Data Analysis"],
    github: "#",
    live: "#",
    image: "/food-waste.png" // <-- Make sure this matches your exact file name!
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-20 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900/50 rounded-3xl">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Featured Projects</h2>
      <div className="w-20 h-1 bg-blue-500 mx-auto mb-16"></div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col h-full overflow-hidden"
          >
            {/* The Image Container */}
<div className="relative w-full h-56 bg-white dark:bg-white rounded-xl mb-6 overflow-hidden flex items-center justify-center p-4 shadow-inner">              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-contain transition-transform duration-500 hover:scale-110"
                onError={(e) => {
                  // Fallback if the image name is typed incorrectly
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/600x400?text=Image+Not+Found";
                }}
              />
            </div>
            
            <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tag) => (
                <span key={tag} className="text-xs font-bold px-3 py-1 bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4 border-t border-gray-100 dark:border-gray-700 pt-4">
              <a href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-blue-500 transition-colors">
                <FiGithub /> Code
              </a>
              <a href={project.live} className="flex items-center gap-2 text-sm font-medium hover:text-blue-500 transition-colors">
                <FiExternalLink /> Details
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}