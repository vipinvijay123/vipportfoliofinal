import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import TechStack from "@/components/sections/TechStack";
import Certifications from "@/components/sections/Certifications";
import Services from "@/components/sections/Services";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <TechStack />
      <Certifications />
      <Services />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
}
