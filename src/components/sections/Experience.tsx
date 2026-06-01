"use client";
import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";

const experiences = [
  {
    id: 1,
    role: "Web Developer Intern",
    company: "Sunstone, Ghaziabad",
    date: "Aug 2025 - Jan 2026",
    description: "Developed user interfaces with modern JavaScript frameworks, HTML5, and CSS3. Built interactive prototypes using jQuery for client presentations and feedback sessions. Mentored Senior Java Web Developers and learned efficient development techniques.",
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-20 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Work Experience</h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-16"></div>
      </motion.div>

      <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-3 md:ml-0 md:mx-auto space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative pl-8 md:pl-0"
          >
            <div className="absolute left-[-9px] md:left-1/2 md:-ml-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 border-4 border-white dark:border-gray-900 z-10"></div>
            <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:ml-auto md:text-left" : "md:pl-12 md:text-right md:mr-auto"}`}>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{exp.role}</h3>
                <h4 className="text-lg text-blue-600 dark:text-blue-400 font-medium mb-3 flex items-center gap-2 justify-start md:justify-normal">
                  <FiBriefcase className="text-sm" /> {exp.company}
                </h4>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-500 dark:text-gray-400 mb-4 justify-start md:justify-normal">
                  <FiCalendar /> {exp.date}
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-left">
                  {exp.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}