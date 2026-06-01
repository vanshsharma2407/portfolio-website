"use client";
import { motion } from "framer-motion";
import { FiBookOpen, FiAward } from "react-icons/fi";

const qualifications = [
  {
    id: 1,
    degree: "B.Tech Computer Science (AI & ML)",
    institution: "Hi-Tech Institute of Engineering & Technology",
    date: "Expected July 2026",
    description: "Specializing in Artificial Intelligence, Machine Learning algorithms, deep learning, NLP, and computer vision. Affiliated with Dr. A.P.J. Abdul Kalam Technical University.",
  },
  {
    id: 2,
    degree: "Intermediate",
    institution: "Shri Sanatan Dharam Inter College",
    date: "June 2022",
    description: "Affiliated with U.P. Board. Focused on core academic foundations in preparation for engineering.",
  },
  {
    id: 3,
    degree: "High School",
    institution: "Spring Dale Public School",
    date: "June 2020",
    description: "Affiliated with CBSE Board. Developed strong problem-solving abilities and foundational technical skills.",
  }
];

export default function Qualifications() {
  return (
    <section id="qualifications" className="py-24 px-6 md:px-20 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Education & Qualifications</h2>
        <div className="w-20 h-1 bg-purple-500 mx-auto mb-16"></div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {qualifications.map((qual, index) => (
          <motion.div
            key={qual.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col h-full"
          >
            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center text-2xl mb-6">
              <FiBookOpen />
            </div>
            <h3 className="text-xl font-bold mb-2">{qual.degree}</h3>
            <h4 className="text-md font-medium text-gray-500 dark:text-gray-400 mb-4">{qual.institution}</h4>
            <div className="flex items-center gap-2 text-sm font-bold text-purple-500 mb-4">
              <FiAward /> {qual.date}
            </div>
            <p className="text-gray-600 dark:text-gray-300 flex-grow text-sm">
              {qual.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}