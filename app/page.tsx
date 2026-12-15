import Navbar from "../components/layout/Navbar";
import Hero from "../components/layout/Hero/Hero";
import Experience from "../components/layout/Experience/Experience";
import Projects from "../components/layout/Projects/Projects";
  
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
    </>
  );
}
