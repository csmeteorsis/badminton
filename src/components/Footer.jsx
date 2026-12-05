import Button from "./ui/Button.jsx";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#register", label: "Register" },
  { href: "#faq", label: "FAQ" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="rounded-t-[2.5rem] bg-ink text-cream">
      {/* Closing call to action */}
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-cream/15 pb-14 lg:flex-row lg:items-center">
          <div>
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-clay-soft">
              Ready when you are
            </p>
            <h2 className="mt-3 max-w-xl font-heading text-3xl font-black leading-tight tracking-tight text-cream sm:text-4xl">
              The room is waiting. Play bat now!
            </h2>
          </div>
          <Button href="#register" className="shrink-0 px-8 py-4 text-lg">
            book room now
          </Button>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-clay font-heading text-lg font-black text-white"
            >
              B
            </span>
            <span className="font-heading text-2xl font-black tracking-tight text-cream">
              BAT
            </span>
          </a>
          <p className="mt-4 max-w-sm font-heading text-lg font-bold text-clay-soft">
            play bat now!
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/70">
            A friendly campus home for students who want to start session
            classes — book a room, join a course, and just play at once.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-widest text-cream/60">
            Explore
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {NAV.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded text-sm text-cream/85 underline-offset-4 transition-colors hover:text-clay-soft hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-widest text-cream/60">
            Contact
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            <li>
              <a
                href="mailto:play@bat.club"
                className="rounded text-cream/85 underline-offset-4 transition-colors hover:text-clay-soft hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                play@bat.club
              </a>
            </li>
            <li>
              <a
                href="https://facrbook.com/123456"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded text-cream/85 underline-offset-4 transition-colors hover:text-clay-soft hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="M13.5 21v-8.25h2.77l.41-3.22H13.5V7.47c0-.93.26-1.57 1.6-1.57h1.71V3.01c-.3-.04-1.31-.13-2.5-.13-2.47 0-4.16 1.51-4.16 4.29v2.37H7.4v3.22h2.75V21h3.35Z" />
                </svg>
                facrbook.com/123456
                <span aria-hidden="true" className="text-xs">
                  ↗
                </span>
              </a>
            </li>
            <li className="text-cream/70">
              24 Maple Street, Union Square
              <br />
              New York, NY 10003
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs text-cream/60 sm:flex-row sm:px-8 sm:text-left">
          <p>© {year} BAT · Just play at once.</p>
          <p>
            Built for students ·{" "}
            <a
              href="#top"
              className="rounded underline-offset-4 transition-colors hover:text-clay-soft hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              Back to top
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
