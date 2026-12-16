import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

export type Item = "Home" | "Experience" | "Projects" | "Contact";
export const items: Item[] = ["Home", "Experience", "Projects", "Contact"];

export const useNavBar = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [selected, setSelected] = useState<Item>("Home");
  const [isOpen, setIsOpen] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame: number = 0;

    const updateSelected: () => void = () => {
      frame = 0;
      const sections: { item: Item; element: HTMLElement }[] = items.flatMap((item) => {
        const element: HTMLElement | null = document.getElementById(item.toLowerCase());
        return element ? [{ item, element }] : [];
      });

      if (sections.length === 0) return;

      const documentHeight: number = document.documentElement.scrollHeight;
      if (documentHeight > window.innerHeight && window.scrollY + window.innerHeight >= documentHeight - 2) {
        setSelected(sections[sections.length - 1].item);
        return;
      }

      const threshold: number = Math.max(navbarRef.current?.getBoundingClientRect().height ?? 0, 96) + 1;
      let current: Item = sections[0].item;

      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= threshold) {
          current = section.item;
        }
      }
      setSelected(current);
    };

    const scheduleUpdate: () => void = () => {
      if (!frame) frame = window.requestAnimationFrame(updateSelected);
    };

    updateSelected();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return { resolvedTheme, setTheme, selected, isOpen, setIsOpen, navbarRef };
}