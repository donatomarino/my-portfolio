import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "./projects.data";

export default function Card({ project }: { project: Project }) {
  return (
    <article className="mx-auto w-full max-w-4xl overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/9]">
        <Image
          src={project.img}
          alt={`${project.title}`}
          fill
          sizes="(max-width: 768px) 90vw, 896px"
          className="object-contain"
        />
      </div>

      <div data-card-content className="p-5 sm:p-7 md:p-8">
        <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/75 sm:text-base">
          {project.desc}
        </p>

        {project.stack && (
          <ul aria-label="Tecnologías utilizadas" className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary sm:text-sm"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-col gap-3 border-t border-foreground/10 pt-5 sm:flex-row sm:flex-wrap">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${link.styles} inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:flex-1`}
            >
              {link.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}