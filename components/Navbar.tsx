"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import { navLinks } from "../lib/constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-brand-line bg-brand-white transition-shadow ${
        scrolled ? "shadow-sm" : "shadow-none"
      }`}
    >
      <div className="container flex h-[72px] items-center justify-between">
        <a href="#top" className="text-lg font-black uppercase tracking-[0.2em]">
          Smack Burger
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-bold uppercase tracking-[0.25em] text-brand-black/80 transition hover:text-brand-red"
            >
              {link.label}
            </a>
          ))}
          <Button variant="primary" asChild href="#order">
            ORDER NOW
          </Button>
        </nav>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-md border border-brand-line text-brand-black md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span className="flex h-4 w-5 flex-col justify-between">
            <span className="block h-0.5 w-full bg-brand-black" />
            <span className="block h-0.5 w-full bg-brand-black" />
            <span className="block h-0.5 w-full bg-brand-black" />
          </span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-brand-line bg-brand-white md:hidden">
          <div className="container flex flex-col gap-6 py-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-bold uppercase tracking-[0.25em] text-brand-black/80"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button variant="primary" asChild href="#order" className="w-full">
              ORDER NOW
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
