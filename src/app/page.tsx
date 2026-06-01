import dynamic from "next/dynamic";
import Navbar from "../components/sections/Navbar";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Qualifications from "../components/sections/Qualifications";
import Experience from "../components/sections/Experience";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";

// This tells Next.js to NOT render the 3D canvas on the server
const Hero = dynamic(() => import("../components/sections/Hero"), { 
  ssr: false 
});

export default function Home() {
  return (
    <main className="relative bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Qualifications />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}