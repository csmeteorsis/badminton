import { useState } from "react";
import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const FIELD =
  "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3.5 font-body text-base text-ink placeholder:text-ink/70 transition-all duration-200 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/40";

const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=-73.9975%2C40.7320%2C-73.9820%2C40.7400&layer=mapnik&marker=40.7360%2C-73.9898";

export default function Registration() {
  const [submitted, setSubmitted] = useState(false);
  const [intent, setIntent] = useState("room");

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="register"
      aria-labelledby="register-title"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="register-title"
          eyebrow="Register & contact"
          eyebrowClass="text-red-700 underline underline-offset-4"
          title="Save your spot in 60 seconds"
          lead="Book a room, register for a course or sign up for the next event — one short form, and we confirm by email the same day."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* ---------- Form ---------- */}
          <Reveal>
            <div className="rounded-[2rem] bg-white p-6 shadow-[0_30px_70px_-50px_rgba(46,42,38,0.7)] ring-1 ring-ink/10 sm:p-9">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full min-h-[24rem] flex-col items-center justify-center px-4 text-center"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-clay/15 text-3xl"
                  >
                    🏸
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-ink">
                    You're in — see you on court!
                  </h3>
                  <p className="mt-3 max-w-sm text-ink/70">
                    We received your {intent === "room" ? "room booking" : "registration"}{" "}
                    request and will email your confirmation shortly. Just play
                    at once.
                  </p>
                  <Button
                    variant="soft"
                    className="mt-7"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <fieldset>
                    <legend className="font-heading text-sm font-extrabold uppercase tracking-widest text-clay-deep">
                      What are you registering for?
                    </legend>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {[
                        { id: "room", label: "Book a room" },
                        { id: "course", label: "Course" },
                        { id: "event", label: "Event" },
                      ].map((opt) => (
                        <label
                          key={opt.id}
                          className={`cursor-pointer rounded-2xl border px-4 py-3 text-center font-heading text-sm font-bold transition-all duration-200 ${
                            intent === opt.id
                              ? "border-clay bg-clay/10 text-clay-deep ring-1 ring-clay/40"
                              : "border-ink/15 bg-white text-ink/70 hover:border-ink/30 hover:bg-sand/60"
                          }`}
                        >
                          <input
                            type="radio"
                            name="intent"
                            value={opt.id}
                            checked={intent === opt.id}
                            onChange={() => setIntent(opt.id)}
                            className="sr-only"
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-heading text-sm font-bold text-ink"
                      >
                        Full name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Alex Rivera"
                        className={`mt-1.5 ${FIELD}`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-heading text-sm font-bold text-ink"
                      >
                        Student email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="alex@campus.edu"
                        className={`mt-1.5 ${FIELD}`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="date"
                        className="block font-heading text-sm font-bold text-ink"
                      >
                        Preferred date
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        className={`mt-1.5 ${FIELD}`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="players"
                        className="block font-heading text-sm font-bold text-ink"
                      >
                        Players
                      </label>
                      <select
                        id="players"
                        name="players"
                        defaultValue="2"
                        className={`mt-1.5 ${FIELD}`}
                      >
                        <option value="1">Just me</option>
                        <option value="2">2 players</option>
                        <option value="4">3–4 players</option>
                        <option value="8">5–8 players</option>
                        <option value="12">9–12 players</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="message"
                      className="block font-heading text-sm font-bold text-ink"
                    >
                      Anything we should know? <span className="text-ink/70">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Beginner group of four — we'd love a corner room if possible."
                      className={`mt-1.5 resize-y ${FIELD}`}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="mt-6 w-full px-8 py-4 text-lg"
                  >
                    book room now
                  </Button>
                  <p className="mt-3 text-center text-xs leading-relaxed text-ink/70">
                    We reply within one working day. Student ID required on
                    arrival.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* ---------- Map & contact ---------- */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-6">
              <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_30px_70px_-50px_rgba(46,42,38,0.7)] ring-1 ring-ink/10">
                <iframe
                  title="Map showing the BAT courts at 24 Maple Street"
                  src={MAP_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full rounded-[1.5rem] border-0 sm:h-80"
                />
              </div>

              <div className="flex flex-1 flex-col gap-5 rounded-[2rem] bg-sand/80 p-6 ring-1 ring-ink/10 sm:p-8">
                <div>
                  <h3 className="font-heading text-xl font-extrabold text-ink">
                    Find us
                  </h3>
                  <address className="mt-2 not-italic text-base leading-relaxed text-ink/70">
                    BAT Courts · 24 Maple Street
                    <br />
                    Union Square, New York, NY 10003
                  </address>
                  <a
                    href="https://www.openstreetmap.org/?mlat=40.7360&mlon=-73.9898#map=16/40.7360/-73.9898"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-full font-heading text-sm font-extrabold text-clay-deep underline-offset-4 transition-colors hover:text-clay-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2 focus-visible:ring-offset-sand"
                  >
                    Open full map
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <dl className="grid gap-3 border-t border-ink/10 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-heading font-extrabold text-ink">Opening hours</dt>
                    <dd className="mt-1 text-ink/70">Mon–Fri 07:00–22:00</dd>
                    <dd className="text-ink/70">Sat–Sun 09:00–20:00</dd>
                  </div>
                  <div>
                    <dt className="font-heading font-extrabold text-ink">Direct</dt>
                    <dd className="mt-1">
                      <a
                        href="mailto:play@bat.club"
                        className="text-ink/70 underline-offset-4 transition-colors hover:text-clay-deep hover:underline"
                      >
                        play@bat.club
                      </a>
                    </dd>
                    <dd>
                      <a
                        href="https://facrbook.com/123456"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink/70 underline-offset-4 transition-colors hover:text-clay-deep hover:underline"
                      >
                        facrbook.com/123456
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
