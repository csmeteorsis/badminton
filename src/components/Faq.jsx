import { useState } from "react";
import Reveal from "./ui/Reveal.jsx";

const QUESTIONS = [
  {
    q: "How do I book a new room?",
    a: "Choose “Book a room” in the form, pick your date and group size, and hit send. You will get an email confirmation the same day with your room number and entry code. New rooms are released every Monday at 7am, with priority slots for students.",
  },
  {
    q: "Who can register for courses and events?",
    a: "Any enrolled student with a valid campus ID can register — no prior experience needed. Staff and alumni are welcome too, just bring ID on your first visit.",
  },
  {
    q: "Does a session class cost extra?",
    a: "Your first session class is free with any booking. After that, courses are billed per term and include all equipment, coaching and court time.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Cancel free of charge up to 12 hours before your slot from the link in your confirmation email. Later cancellations are refunded as BAT credit so you can rebook another time.",
  },
  {
    q: "Where exactly are you, and can I just walk in?",
    a: "We are at 24 Maple Street by Union Square — a five-minute walk from the main campus gate. Walk-ins are welcome during opening hours, but weekends fill up fast, so booking ahead is smarter.",
  },
];

function FaqItem({ item, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <li className="overflow-hidden rounded-lg bg-white ring-1 ring-ink/10 transition-shadow duration-300 hover:shadow-[0_24px_50px_-40px_rgba(46,42,38,0.7)]">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-clay-deep"
        >
          <span className="font-heading text-[2rem] font-extrabold leading-snug text-ink">
            {item.q}
          </span>
          <span
            aria-hidden="true"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-heading text-xl font-bold transition-all duration-300 ${
              open
                ? "rotate-45 bg-clay-deep text-white"
                : "bg-clay/15 text-clay-deep"
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-all duration-400 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-[0.95rem] leading-relaxed text-ink/75">
            {item.a}
          </p>
        </div>
      </div>
    </li>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-32 bg-sand/70 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-clay-dark">
            Good to know
          </p>
          <h2
            id="faq-title"
            className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Questions, answered
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/75">
            Everything you need before your first visit. Still unsure? Message
            us on Facebook and a real person will reply.
          </p>
          <a
            href="https://facrbook.com/123456"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-heading text-sm font-extrabold text-ink ring-1 ring-ink/15 transition-all duration-200 hover:-translate-y-0.5 hover:ring-clay-deep/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep"
          >
            Ask on Facebook
            <span aria-hidden="true">↗</span>
          </a>
        </Reveal>

        <Reveal delay={100}>
          <ul className="flex flex-col gap-3">
            {QUESTIONS.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
