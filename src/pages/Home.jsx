import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Experience from "../components/sections/Experience";
import Education from "../components/sections/Education";
import Projects from "../components/sections/Projects";
import WorkApproach from "../components/sections/WorkApproach";
import Resume from "../components/sections/Resume";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <WorkApproach />
      <Resume />
      <Contact />
    </main>
  );
}
