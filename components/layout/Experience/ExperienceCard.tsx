'use client';

import { Experience } from './experience.data';
import styles from './ExperienceCard.module.css';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative">
      {/* Timeline dot - hidden on mobile */}
      <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-12">
        <div className={`w-4 h-4 bg-secondary rounded-full ring-4 ring-background relative z-10 ${styles.node}`} />
      </div>

      {/* Card container */}
      <div className={`md:w-1/2 ${isEven ? 'md:ml-0 md:mr-auto md:pr-16' : 'md:ml-auto md:mr-0 md:pl-16'}`}>
        <div className={`group relative bg-gradient-to-br from-foreground/5 to-foreground/0 border border-foreground/10 hover:border-secondary/50 rounded-xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/10 ${styles.timelineCard} ${isEven ? styles.cardFromLeft : styles.cardFromRight}`}>
          
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-secondary mb-1">
              {experience.title}
            </h3>
            <p className="text-sm sm:text-base text-foreground/70 font-medium">
              {experience.company}
            </p>
            <p className="mt-1 text-sm text-foreground/60">
              {experience.period}
            </p>
          </div>

          {/* Responsibilities */}
          <ul className="space-y-3 sm:space-y-4">
            {experience.responsabilities.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm sm:text-base text-foreground/80 leading-relaxed">
                <span className="text-secondary font-bold flex-shrink-0 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Decorative accent - top right */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-secondary/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
        </div>
      </div>
    </div>
  );
}
