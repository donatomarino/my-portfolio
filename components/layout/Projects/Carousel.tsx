"use client";

import { Children, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Carousel.module.css";

const SWIPE_THRESHOLD = 50;
const AUTO_ADVANCE_INTERVAL = 5000;

export default function Carousel({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const selected = Math.min(active, Math.max(slides.length - 1, 0));

  useEffect(() => {
    if (slides.length < 2 || paused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActive((current) => (Math.min(current, slides.length - 1) + 1) % slides.length);
    }, AUTO_ADVANCE_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [paused, selected, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const showNext = () => {
    setActive((current) => (Math.min(current, slides.length - 1) + 1) % slides.length);
  };

  const showPrevious = () => {
    setActive((current) => (Math.min(current, slides.length - 1) - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.screenX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.screenX;
    touchStartX.current = null;

    if (startX === null || endX === undefined) {
      return;
    }

    const difference = startX - endX;
    if (Math.abs(difference) > SWIPE_THRESHOLD) {
      if (difference > 0) {
        showNext();
      } else {
        showPrevious();
      }
    }
  };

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
          touchStartX.current = null;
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
