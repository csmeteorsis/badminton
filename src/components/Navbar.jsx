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
    const onScroll = () => setScrolled(window.scrollY > 8);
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
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top strip: logo + tagline + actions */}
      <div
        className={`border-b border-ink/10 bg-white/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-20px_rgba(36,66,94,0.8)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-md bg-clay-deep font-heading text-base font-black text-white transition-transform duration-200 group-hover:scale-105"
            >
              B
            </span>
            <span className="font-heading text-xl font-black tracking-tight text-navy">
              BAT
            </span>
            <span className="hidden font-heading text-sm font-bold text-ink/75 sm:inline">
              — play bat now!
            </span>
          </a>

          <div className="flex items-center gap-2">
            <Button href="#register" className="hidden px-5 py-2.5 text-sm sm:inline-flex">
              book room now
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-md bg-sand text-navy ring-1 ring-ink/15 transition hover:bg-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep md:hidden"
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
        </div>
      </div>

      {/* Solid blue menu bar (desktop) */}
      <nav
        aria-label="Main navigation"
        className="hidden bg-clay-deep shadow-[0_8px_20px_-14px_rgba(14,93,147,0.9)] md:block"
      >
        <div className="mx-auto flex max-w-6xl items-center px-5 sm:px-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex h-11 items-center px-5 font-heading text-sm font-bold uppercase tracking-wider text-white/90 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-3 mt-2 rounded-lg bg-white shadow-[0_20px_45px_-25px_rgba(36,66,94,0.8)] ring-1 ring-ink/10 md:hidden"
      >
        <div className="flex flex-col gap-1 p-3">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-4 py-3 font-heading text-base font-bold text-ink transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep"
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
