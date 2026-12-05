import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const SUPPORTING = [
  {
    n: "02",
    title: "Start a session class",
    body: "Small-group classes led by coaches, built for beginners who have never held a bat. Your first session is free — turn up in sneakers and we do the rest.",
    cta: "see class times",
  },
  {
    n: "03",
    title: "Register for events",
    body: "Open nights, the inter-college cup and faculty mix-ins. Reserve your spot in seconds and bring a friend — spectators always welcome.",
    cta: "join an event",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="services-title"
          eyebrow="What you can book"
          title="One tap from the court"
          lead="Everything at BAT is built around a single idea: less admin, more play. Start with a room, stay for the classes."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* Featured offering */}
          <Reveal className="lg:col-span-1">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-clay-deep p-8 text-white shadow-[0_30px_70px_-40px_rgba(140,69,38,0.95)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgba(140,69,38,1)]">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125"
              />
              <span className="font-heading text-sm font-black tracking-widest text-white/95">
                01 · MOST BOOKED
              </span>
              <h3 className="mt-4 font-heading text-3xl font-extrabold leading-tight">
                Book a room
              </h3>
              <p className="mt-4 flex-1 text-base leading-relaxed text-white/95">
                Book a new room for you and your crew. Pick a slot, choose your
                room, done — confirmation lands in your inbox instantly, and new
                rooms open every Monday at 7am with priority for students.
              </p>
              <ul className="mt-6 space-y-2 text-sm font-heading font-bold text-white/95">
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white" />
                  Free cancellation up to 12h before
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white" />
                  Rooms for 2 to 12 players
                </li>
              </ul>
              <Button
                href="#register"
                variant="secondary"
                className="mt-7 w-full px-6 py-4"
              >
                book room now
              </Button>
            </article>
          </Reveal>

          {SUPPORTING.map((item, i) => (
            <Reveal key={item.title} delay={100 + i * 100}>
              <article className="flex h-full flex-col rounded-[2rem] bg-white p-8 ring-1 ring-ink/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-45px_rgba(46,42,38,0.7)] hover:ring-clay/40">
                <span className="font-heading text-sm font-black tracking-widest text-clay-deep">
                  {item.n}
                </span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-4 flex-1 text-base leading-relaxed text-ink/70">
                  {item.body}
                </p>
                <a
                  href="#register"
                  className="group mt-6 inline-flex items-center gap-2 self-start rounded-full font-heading text-sm font-extrabold text-clay-deep transition-colors hover:text-clay-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  {item.cta}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
