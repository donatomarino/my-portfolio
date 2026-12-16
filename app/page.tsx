import Navbar from "../components/layout/Navbar/Navbar";
import Hero from "../components/layout/Hero/Hero";
import Experience from "../components/layout/Experience/Experience";
import Projects from "../components/layout/Projects/Projects";
import Contact from "../components/layout/Contact/Contact";
  
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
