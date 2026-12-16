"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./Carousel.module.css";
import { useCarousel } from "./useCarousel";

export default function Carousel({ children }: { children: ReactNode }) {
  const carousel = useCarousel(children);
  if (!carousel) return null;
  const {
    slides,
    selected,
    showNext,
    showPrevious,
    handleTouchStart,
    handleTouchEnd,
    setPaused,
    setActive,
  } = carousel;
  
  return (
    <div
      className={styles.carousel}
      role="region"
      aria-label="Proyectos"
      aria-roledescription="carrusel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setPaused(false);
        }
      }}
    >
      <div
        className={styles.track}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          setActive(selected);
        }}
      >
        {slides.map((slide, index) => {
          const position =
            index === selected
              ? "active"
              : index === (selected + 1) % slides.length
                ? "next"
                : index === (selected - 1 + slides.length) % slides.length
                  ? "prev"
                  : "hidden";
          const isActive = position === "active";

          return (
            <div
              key={index}
              className={`${styles.slide} ${styles[position]}`}
              data-active={isActive}
              style={{ zIndex: isActive ? 3 : position === "hidden" ? 0 : 2 }}
              aria-roledescription="diapositiva"
              aria-label={`Proyecto ${index + 1} de ${slides.length}`}
              aria-hidden={!isActive}
              inert={!isActive}
            >
              {slide}
            </div>
          );
        })}

        {slides.length > 1 && (
          <>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label="Progreso de proyectos"
              aria-valuemin={1}
              aria-valuemax={slides.length}
              aria-valuenow={selected + 1}
            >
              <div
                className={styles.progress}
                style={{ width: `${((selected + 1) / slides.length) * 100}%` }}
              />
            </div>

            <button
              type="button"
              className={`${styles.navButton} ${styles.previousButton}`}
              aria-label="Proyecto anterior"
              onClick={showPrevious}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`${styles.navButton} ${styles.nextButton}`}
              aria-label="Proyecto siguiente"
              onClick={showNext}
            >
              <ChevronRight aria-hidden="true" />
            </button>

            <div className={styles.indicators} aria-label="Seleccionar proyecto">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={styles.indicator}
                  aria-label={`Ir al proyecto ${index + 1}`}
                  aria-current={index === selected ? "step" : undefined}
                  onClick={() => setActive(index)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
