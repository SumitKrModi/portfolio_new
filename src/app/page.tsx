import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Landing */}
      <Hero />
      
      {/* About Context */}
      <About />
      
      {/* Project Showcase */}
      <Projects />
      
      {/* Skills Matrix */}
      <Skills />
      
      {/* Career Timeline */}
      <Experience />
      
      {/* Contact Forms */}
      <Contact />
    </div>
  );
}
