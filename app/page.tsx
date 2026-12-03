import Image from "next/image";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/layout/Hero/Hero";
import Experience from "../components/layout/Experience/Experience";
  
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Experience />
    </>
  );
}
