"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "./Button";
import { heroSlides } from "../lib/constants";

const INTERVAL = 4500;

export default function HeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, INTERVAL);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="top" className="relative min-h-[90vh] w-full overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={slide.label}
          className={`fade-slide ${index === active ? "active" : ""}`}
        >
          <Image
            src={slide.src}
            alt={slide.label}
            fill
            priority={index === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/90 via-brand-black/40 to-transparent md:bg-gradient-to-t" />

      <div className="relative z-10 flex min-h-[90vh] items-start md:items-end">
        <div className="container pt-20 md:pt-0 pb-12 md:pb-28">
          <div className="max-w-xl text-brand-white">
            <p className="text-xs font-bold uppercase tracking-[0.5em] text-brand-red">
              Brooklyn, NY
            </p>
            <h1 className="mt-4 text-4xl font-black uppercase tracking-tight md:text-6xl lg:text-7xl">
              SMACK BURGER
            </h1>
            <h2 className="mt-4 text-lg font-bold uppercase tracking-[0.3em] md:text-2xl">
              BROOKLYN DONE RIGHT.
            </h2>
            <p className="mt-4 text-sm uppercase tracking-[0.15em] text-brand-white/80">
              Smash burgers. Crispy fries. No shortcuts.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="primaryRed" asChild href="#order">
                ORDER NOW
              </Button>
              <Button variant="secondaryInvert" asChild href="#menu">
                VIEW MENU
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 z-10 flex items-center justify-center gap-3">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.label}
            className={`h-2 w-2 rounded-full border border-brand-white transition ${
              index === active ? "bg-brand-red" : "bg-transparent"
            }`}
            onClick={() => setActive(index)}
            aria-label={`Go to ${slide.label}`}
          />
        ))}
      </div>
    </section>
  );
}
