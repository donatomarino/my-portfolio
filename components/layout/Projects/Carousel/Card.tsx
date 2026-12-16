import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../projects.data";
import Button from "@/components/ui/Button";

export default function Card({ project }: { project: Project }) {
  return (
    <article className="mx-auto w-full max-w-4xl overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/9]">
        <Image
          src={project.img}
          alt={`${project.title}`}
          fill
          loading="eager"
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
            <Button
              key={link.url}
              href={link.url}
              className={link.styles}
              target="_blank"
              rel="noopener noreferrer"
              children={link.label}
            />
          ))}
        </div>
      </div>
    </article>
  );
}