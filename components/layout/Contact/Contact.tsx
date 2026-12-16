"use client";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Form from "./Form";
import { useContact } from "./useContact";

export default function Contact() {
  const { onSubmit, result } = useContact();

  return (
    <section id="contact" className="scroll-reveal scroll-mt-24 py-16 pt-7 sm:py-20 mt-10 sm:mt-0" aria-label="Contact section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="bg-gradient-to-r from-secondary to-secondary/70 bg-clip-text text-center text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl">
          ¡Hablemos!
        </h2>

        <div className="mt-10 grid gap-8 rounded-3xl border border-foreground/10 bg-gradient-to-br from-foreground/5 to-transparent p-6 sm:mt-14 sm:p-8 lg:grid-cols-2 lg:gap-16 lg:p-12">
          <div>
            <span className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              Contacto
            </span>

            <h3 className="max-w-md text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl mt-5">
              Construyamos algo{" "}
              <span className="text-secondary">juntos.</span>
            </h3>

            <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/65">
              ¿Tienes una oportunidad profesional, una propuesta o simplemente
              quieres contactar conmigo? Estaré encantado de escucharte.
            </p>


            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/in/donato-marino/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:text-base"
              >
                <FaLinkedin size={20} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/donatomarino"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:text-base"
              >
                <FaGithub size={20} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <Form
            onSubmit={onSubmit}
            result={result}
          />
        </div>
      </div>
    </section>
  );
}
