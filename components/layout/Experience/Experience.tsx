'use client';

import { EXPERIENCES } from './experience.data';
import ExperienceCard from './ExperienceCard';

export default function Experience() {
  return (
    <section id="experience" aria-label="Experience section" className="scroll-reveal scroll-mt-24 bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-secondary to-secondary/70 bg-clip-text text-transparent">
            Experiencia Laboral
          </h2>
        </div>

        {/* Timeline */}
        <div className="space-y-8 relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-secondary via-secondary/60 to-secondary/20" />

          {/* Experience cards */}
          <div className="space-y-8">
            {EXPERIENCES.map((experience, index) => (
              <ExperienceCard key={index} experience={experience} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}