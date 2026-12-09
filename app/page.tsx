import Navbar from "@/components/Navbar";
import Character from "@/components/Character";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import ScrollAnimation from "@/components/ScrollAnimation";

export default function Home() {
  return (
    <>
      <Navbar />
      <Character />
      <main>
        <Hero />
        <About />
        <Projects />
        <Research />
        <Skills />
        <Contact />
      </main>
      <ScrollAnimation />
    </>
  );
}
