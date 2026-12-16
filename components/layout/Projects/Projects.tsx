import { projects } from "./projects.data";
import Card from "./Carousel/Card";
import Carousel from "./Carousel/Carousel";

export default function Projects() {
  return (
    <section id="projects" className="scroll-reveal scroll-mt-24 py-12 pb-5 sm:py-16" aria-label="Projects section">
      <h2
        className="mb-8 bg-gradient-to-r from-secondary to-secondary/70 bg-clip-text text-center text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl"
      >
        Mis Proyectos
      </h2>

      <Carousel>
        {projects.map((project) => (
          <Card key={project.title} project={project} />
        ))}
      </Carousel>
    </section>
  );
}