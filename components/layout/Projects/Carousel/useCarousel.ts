import { Children, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";

const SWIPE_THRESHOLD: number = 50;
const AUTO_ADVANCE_INTERVAL: number = 5000;

export const useCarousel = (children: ReactNode) => {
  const slides: ReactNode[] = Children.toArray(children);
  const [active, setActive] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);
  const touchStartX: React.MutableRefObject<number | null> = useRef<number | null>(null);
  const selected: number = Math.min(active, Math.max(slides.length - 1, 0));

  useEffect(() => {
    if (slides.length < 2 || paused) {
      return;
    }

    const intervalId: number = window.setInterval(() => {
      setActive((current) => (Math.min(current, slides.length - 1) + 1) % slides.length);
    }, AUTO_ADVANCE_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [paused, selected, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const showNext: () => void = () => {
    setActive((current) => (Math.min(current, slides.length - 1) + 1) % slides.length);
  };

  const showPrevious: () => void = () => {
    setActive((current) => (Math.min(current, slides.length - 1) - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.screenX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX: number | null = touchStartX.current;
    const endX: number | undefined = event.changedTouches[0]?.screenX;
    touchStartX.current = null;

    if (startX === null || endX === undefined) {
      return;
    }

    const difference: number = startX - endX;
    if (Math.abs(difference) > SWIPE_THRESHOLD) {
      if (difference > 0) {
        showNext();
      } else {
        showPrevious();
      }
    }
  };

  return {
    slides,
    selected,
    showNext,
    showPrevious,
    handleTouchStart,
    handleTouchEnd,
    setPaused,
    setActive,
  };
};