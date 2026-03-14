import { navLinks, socialLinks } from "../lib/constants";
import CheckerStrip from "./CheckerStrip";

export default function Footer() {
  return (
    <>
      <CheckerStrip />
      <footer className="border-t border-brand-line bg-brand-white">
        <div className="container py-16">
          <div className="grid gap-10 md:grid-cols-3">
            <div className="flex flex-col gap-4">
              <span className="text-lg font-black uppercase tracking-[0.2em]">Smack Burger</span>
              <p className="text-sm uppercase tracking-[0.12em] text-brand-black/60">
                Smash burgers made for Brooklyn.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-[0.25em] text-brand-black/70 hover:text-brand-red"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#"
                className="text-xs font-bold uppercase tracking-[0.25em] text-brand-black/70 hover:text-brand-red"
              >
                CONTACT
              </a>
            </div>
            <div className="flex items-start gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-line text-brand-black transition hover:border-brand-red hover:text-brand-red"
                >
                  <span className="text-xs font-bold uppercase">{social.label[0]}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 border-t border-brand-line pt-6 text-xs uppercase tracking-[0.2em] text-brand-black/50">
            (C) 2026 Smack Burger. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
