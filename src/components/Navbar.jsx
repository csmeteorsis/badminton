import { useEffect, useState } from "react";
import Button from "./ui/Button.jsx";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#register", label: "Register" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink/10 bg-cream/90 shadow-[0_10px_30px_-24px_rgba(46,42,38,0.6)] backdrop-blur-md"
          : "border-b border-transparent bg-cream/60 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-clay-deep font-heading text-lg font-black text-white transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-105"
          >
            B
          </span>
          <span className="font-heading text-2xl font-black tracking-tight text-ink">
            BAT
          </span>
          <span className="hidden rounded-full bg-clay/15 px-2.5 py-1 font-heading text-[0.65rem] font-extrabold uppercase tracking-widest text-clay-dark sm:inline">
            play bat now!
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 font-heading text-sm font-bold text-ink/75 transition-colors duration-200 hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button href="#register" className="hidden px-6 py-3 text-sm sm:inline-flex">
            book room now
          </Button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/15 transition hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep md:hidden"
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full rounded bg-ink transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full rounded bg-ink transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-full rounded bg-ink transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-ink/10 bg-cream/95 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-heading text-base font-bold text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep"
            >
              {link.label}
            </a>
          ))}
          <Button
            href="#register"
            onClick={() => setOpen(false)}
            className="mt-2 w-full sm:hidden"
          >
            book room now
          </Button>
        </div>
      </div>
    </header>
  );
}
