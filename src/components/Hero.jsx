import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";
import SmartImage from "./ui/SmartImage.jsx";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1100&q=70";

function FacebookIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-8.25h2.77l.41-3.22H13.5V7.47c0-.93.26-1.57 1.6-1.57h1.71V3.01c-.3-.04-1.31-.13-2.5-.13-2.47 0-4.16 1.51-4.16 4.29v2.37H7.4v3.22h2.75V21h3.35Z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      {/* Organic background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-28 h-[26rem] w-[26rem] rounded-full bg-clay/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sand blur-2xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-heading text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-clay-deep ring-1 ring-ink/10">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-clay" />
              Students · Session classes · Events
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-6 font-heading text-[2.6rem] font-black leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
            >
              Play bat now.{" "}
              <span className="text-clay-deep">Book your room</span> in under a
              minute.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">
              BAT is the friendly campus spot for students who want to start
              session classes. Reserve a room, join a course, register for the
              next event — <em className="not-italic font-semibold text-ink">just play at once.</em>
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#register" className="px-8 py-4 text-lg">
                book room now
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Button>
              <Button href="#services" variant="secondary" className="px-8 py-4 text-lg">
                Explore services
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink/75">
              <span className="font-heading font-bold text-ink">
                ★ 4.9 student rating
              </span>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-ink/30 sm:block" />
              <span>2,400+ rooms booked this term</span>
              <a
                href="https://facrbook.com/123456"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-heading font-bold text-ink ring-1 ring-ink/10 transition-all duration-300 hover:-translate-y-0.5 hover:ring-clay/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep"
                aria-label="BAT on Facebook (opens in a new tab)"
              >
                <FacebookIcon className="h-4 w-4 text-clay-deep transition-colors group-hover:text-clay" />
                Facebook
              </a>
            </div>
          </Reveal>
        </div>

        {/* Image collage */}
        <Reveal delay={180} className="relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[2.75rem] rounded-tr-[6rem] rounded-bl-[6rem] shadow-[0_40px_80px_-40px_rgba(46,42,38,0.55)] ring-1 ring-ink/10">
              <SmartImage
                src={HERO_IMAGE}
                alt="Students playing a friendly bat match in a bright campus room"
                loading="eager"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 w-56 rounded-3xl bg-white p-5 shadow-[0_24px_50px_-30px_rgba(46,42,38,0.7)] ring-1 ring-ink/10 sm:-left-8">
              <p className="font-heading text-xs font-extrabold uppercase tracking-widest text-clay-deep">
                Next free slot
              </p>
              <p className="mt-1 font-heading text-xl font-extrabold text-ink">
                Today · 17:30
              </p>
              <p className="mt-1 text-sm text-ink/70">Room 4 · riverside court</p>
              <Button href="#register" variant="soft" className="mt-3 w-full px-4 py-2.5 text-sm">
                book room now
              </Button>
            </div>

            <div
              aria-hidden="true"
              className="absolute -right-5 -top-5 hidden h-24 w-24 rounded-full bg-clay/25 ring-8 ring-cream sm:block"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
