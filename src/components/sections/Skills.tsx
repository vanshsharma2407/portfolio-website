"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaPython, FaBrain, FaCode } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiFramer } from "react-icons/si";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const skills = [
  { name: "Python (AI/ML & NLP)", percentage: 90, icon: <FaPython /> },
  { name: "Next.js & React", percentage: 85, icon: <SiNextdotjs /> },
  { name: "TypeScript & JavaScript", percentage: 85, icon: <SiTypescript /> },
  { name: "Tailwind CSS", percentage: 90, icon: <SiTailwindcss /> },
  { name: "Machine Learning & Data", percentage: 85, icon: <FaBrain /> },
  { name: "Framer Motion & GSAP", percentage: 80, icon: <SiFramer /> },
  { name: "C & Core Foundations", percentage: 75, icon: <FaCode /> },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      barsRef.current,
      { width: "0%" },
      {
        width: (i) => `${skills[i].percentage}%`,
        duration: 1.5,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">My Skills</h2>
      <div className="w-20 h-1 bg-blue-500 mx-auto mb-16"></div>

      <div className="max-w-3xl mx-auto space-y-8">
        {skills.map((skill, index) => (
          <div key={skill.name} className="relative">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-3 text-lg font-medium">
                <span className="text-blue-500 text-xl">{skill.icon}</span>
                {skill.name}
              </div>
              <span className="text-sm text-gray-500 font-bold">{skill.percentage}%</span>
            </div>
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                ref={(el) => { barsRef.current[index] = el; }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                style={{ width: "0%" }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}