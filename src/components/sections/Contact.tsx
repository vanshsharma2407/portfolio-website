"use client";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiGithub, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-20 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-8"></div>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          I am currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to connect, I'll try my best to get back to you!
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Email */}
        <motion.a
          href="mailto:vanshsharma7675@gmail.com"
          whileHover={{ y: -5 }}
          className="flex items-center gap-4 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-blue-500 transition-colors"
        >
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center rounded-full text-xl">
            <FiMail />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Email</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm flex-wrap break-all">vanshsharma7675@gmail.com</p>
          </div>
        </motion.a>

        {/* Phone */}
        <motion.a
          href="tel:+919310357675"
          whileHover={{ y: -5 }}
          className="flex items-center gap-4 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-green-500 transition-colors"
        >
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center rounded-full text-xl">
            <FiPhone />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Phone</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">+91 9310357675</p>
          </div>
        </motion.a>

        {/* LinkedIn */}
        <motion.a
          href="https://www.linkedin.com/in/vansh-sharma2407"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -5 }}
          className="flex items-center gap-4 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-blue-700 transition-colors"
        >
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-700 flex items-center justify-center rounded-full text-xl">
            <FiLinkedin />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">LinkedIn</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm flex-wrap break-all">vansh-sharma2407</p>
          </div>
        </motion.a>

        {/* GitHub */}
        <motion.a
          href="https://github.com/vanshsharma2407"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -5 }}
          className="flex items-center gap-4 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-gray-900 dark:hover:border-white transition-colors"
        >
          <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white flex items-center justify-center rounded-full text-xl">
            <FiGithub />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">GitHub</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm flex-wrap break-all">vanshsharma2407</p>
          </div>
        </motion.a>
      </div>
    </section>
  );
}