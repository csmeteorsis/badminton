import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";

function FacebookIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-8.25h2.77l.41-3.22H13.5V7.47c0-.93.26-1.57 1.6-1.57h1.71V3.01c-.3-.04-1.31-.13-2.5-.13-2.47 0-4.16 1.51-4.16 4.29v2.37H7.4v3.22h2.75V21h3.35Z" />
    </svg>
  );
}

/* Right-edge quick actions, Meteorsis-style */
const QUICK_ACTIONS = [
  {
    href: "#register",
    label: "Book a room",
    bg: "bg-clay-deep hover:bg-clay-dark",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
  {
    href: "#gallery",
    label: "View the gallery",
    bg: "bg-[#2f9e55] hover:bg-[#268a48]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="M3 17l5-4 4 3 4-3 5 4" />
      </svg>
    ),
  },
  {
    href: "#faq",
    label: "Read the FAQ",
    bg: "bg-[#d64545] hover:bg-[#c23a3a]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M9.1 9a3 3 0 015.8 1c0 2-3 2.5-3 4.5" />
        <circle cx="12" cy="17.5" r="0.5" fill="currentColor" />
        <circle cx="12" cy="12" r="9.2" />
      </svg>
    ),
  },
  {
    href: "mailto:play@bat.club",
    label: "Email BAT",
    bg: "bg-clay hover:bg-clay-deep",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

/* Original booking conversation for the phone mockup */
const CHAT = [
  { from: "them", text: "Any courts free Friday 6pm? 🏸" },
  { from: "bat", text: "Court 3 is yours — Friday 6:00 pm. Confirmation sent ✓" },
  { from: "them", text: "Perfect. Just play at once!" },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40"
    >
      {/* Scattered deco dots */}
      <span aria-hidden="true" className="absolute left-[7%] top-44 h-5 w-5 rounded-full bg-sun" />
      <span aria-hidden="true" className="absolute right-[18%] top-64 h-3.5 w-3.5 rounded-full bg-clay/70" />
      <span aria-hidden="true" className="absolute left-[42%] top-36 h-3 w-3 rounded-full bg-sky" />
      <span aria-hidden="true" className="absolute right-[8%] bottom-24 h-4 w-4 rounded-full bg-sun/80" />

      {/* Right-edge quick actions */}
      <div className="absolute right-0 top-[36%] z-30 hidden flex-col shadow-[0_10px_30px_-15px_rgba(36,66,94,0.7)] xl:flex">
        {QUICK_ACTIONS.map((action) => (
          <a
            key={action.label}
            href={action.href}
            aria-label={action.label}
            title={action.label}
            className={`flex h-12 w-12 items-center justify-center text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${action.bg}`}
          >
            {action.icon}
          </a>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        {/* Copy */}
        <div>
          <Reveal>
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-clay-dark">
              Message-style booking · no app needed
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-4 font-heading text-4xl font-black leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.5rem]"
            >
              Your court, one message away.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">
              BAT keeps booking as simple as texting a friend. Send your
              request, get a confirmation, and just play at once — built for
              students who want more court time and less admin.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#register" className="px-7 py-3.5 text-lg">
                book room now
              </Button>
              <Button href="#services" variant="secondary" className="px-7 py-3.5 text-lg">
                See how it works
              </Button>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/75">
              <span>
                <span className="font-heading font-black text-ink">★ 4.9</span>{" "}
                student rating
              </span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/30" />
              <span>2,400+ rooms booked this term</span>
              <a
                href="https://facrbook.com/123456"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BAT on Facebook (opens in a new tab)"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-sand text-navy transition-colors hover:bg-sky hover:text-clay-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Phone mockup over the yellow circle */}
        <Reveal delay={160} className="relative">
          <div className="relative mx-auto max-w-[19rem] sm:max-w-[21rem]">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-14 mx-auto h-[21rem] w-[21rem] rounded-full bg-sun sm:h-[23rem] sm:w-[23rem]"
            />
            <span
              aria-hidden="true"
              className="absolute -left-6 top-10 h-4 w-4 rounded-full bg-clay"
            />
            <span
              aria-hidden="true"
              className="absolute -right-3 top-32 h-3 w-3 rounded-full bg-clay-deep"
            />

            <div className="relative mx-auto w-full rounded-[2.75rem] border-[10px] border-[#22262c] bg-[#22262c] shadow-[0_35px_60px_-30px_rgba(36,66,94,0.8)]">
              {/* speaker + camera */}
              <div aria-hidden="true" className="absolute left-1/2 top-1.5 flex -translate-x-1/2 items-center gap-2">
                <span className="h-1.5 w-12 rounded-full bg-[#3a3f46]" />
                <span className="h-2 w-2 rounded-full bg-[#3a3f46]" />
              </div>

              {/* screen */}
              <div className="mt-6 overflow-hidden rounded-[2.1rem] bg-[#f3f5f7]">
                <div className="flex items-center justify-between bg-clay-deep px-5 py-2 text-[0.65rem] font-heading font-bold text-white">
                  <span>9:41 AM</span>
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="tracking-tighter">▮▮▮</span>
                    <span aria-hidden="true">97%</span>
                  </span>
                </div>

                <div className="flex items-center gap-2 border-b border-ink/10 bg-white px-4 py-2.5">
                  <span aria-hidden="true" className="text-clay-deep">‹</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-clay-deep font-heading text-xs font-black text-white">
                    B
                  </span>
                  <div>
                    <p className="font-heading text-xs font-extrabold leading-none text-ink">BAT Courts</p>
                    <p className="mt-0.5 text-[0.65rem] leading-none text-ink/75">always replying</p>
                  </div>
                </div>

                <div className="space-y-2.5 p-3.5">
                  {CHAT.map((msg, i) => (
                    <div
                      key={i}
                      className={`max-w-[85%] rounded-xl px-3.5 py-2 text-[0.8rem] leading-snug ${
                        msg.from === "bat"
                          ? "ml-auto rounded-br-sm bg-clay-deep text-white"
                          : "rounded-bl-sm border border-ink/10 bg-white text-ink"
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                  <p className="pt-1 text-center text-[0.6rem] font-heading font-bold uppercase tracking-widest text-ink/75">
                    today
                  </p>
                </div>

                <div className="px-3.5 pb-4">
                  <div className="flex items-center gap-2 rounded-md border border-ink/15 bg-white px-3 py-2">
                    <span aria-hidden="true" className="text-clay-deep">+</span>
                    <span className="text-xs text-ink/75">Message BAT…</span>
                    <span
                      aria-hidden="true"
                      className="ml-auto flex h-6 w-6 items-center justify-center rounded-md bg-clay-deep text-[0.7rem] text-white"
                    >
                      ➤
                    </span>
                  </div>
                </div>
              </div>
              {/* home indicator */}
              <div aria-hidden="true" className="mx-auto my-2.5 h-1 w-24 rounded-full bg-[#4a4f56]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
