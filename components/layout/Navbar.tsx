"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";

const items = ["Home", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [selected, setSelected] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="border-b border-foreground/10 px-6 md:px-8 lg:px-10 sticky top-0 bg-background/95 backdrop-blur-md z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-x-8 gap-y-3 py-6 md:py-7 lg:py-8">
        {/* Logo */}
        <span className="flex-shrink-0 font-mono text-lg md:text-xl lg:text-2xl font-semibold tracking-tight whitespace-nowrap">
          &lt;donato<span className="text-secondary">dev</span> /&gt;
        </span>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 items-center justify-end gap-x-6 lg:gap-x-10">
          <ul className="flex items-center gap-x-6 lg:gap-x-10">
            {items.map((item) => (
              <li key={item}>
                <a
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-pressed={selected === item}
                  href={`#${item.toLowerCase()}`}
                  className={`cursor-pointer border-b-2 py-2 lg:py-3 text-sm lg:text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                    selected === item
                      ? "border-secondary text-foreground"
                      : "border-transparent text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Theme Toggle Desktop */}
          <button
            type="button"
            className="flex-shrink-0 flex h-11 lg:h-12 w-11 lg:w-12 cursor-pointer items-center justify-center rounded-full bg-bg-primary text-foreground transition-all hover:text-secondary hover:bg-bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Change color theme"
            title="Change color theme"
          >
            <Sun className="theme-icon-dark" aria-hidden="true" size={22} />
            <Moon className="theme-icon-light" aria-hidden="true" size={22} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-x-4">
          <button
            type="button"
            className="flex-shrink-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-bg-primary text-foreground transition-all hover:text-secondary hover:bg-bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Change color theme"
            title="Change color theme"
          >
            <Sun className="theme-icon-dark" aria-hidden="true" size={20} />
            <Moon className="theme-icon-light" aria-hidden="true" size={20} />
          </button>
          
          <button
            type="button"
            className="flex-shrink-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-bg-primary text-foreground transition-all hover:text-secondary hover:bg-bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-foreground/10 py-4">
          <ul className="flex flex-col gap-y-3">
            {items.map((item) => (
              <li key={item}>
                <a
                  type="button"
                  onClick={() => {
                    setSelected(item);
                    setIsOpen(false);
                  }}
                  aria-pressed={selected === item}
                  href={`#${item.toLowerCase()}`}
                  className={`block cursor-pointer border-l-2 pl-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                    selected === item
                      ? "border-secondary text-foreground"
                      : "border-transparent text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}