import { useState } from "react";
import Reveal from "./ui/Reveal.jsx";

export default function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <section aria-labelledby="newsletter-title" className="pb-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid items-center gap-8 rounded-[2.5rem] bg-clay/12 p-7 ring-1 ring-clay/25 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-clay-dark">
                Stay in the loop
              </p>
              <h2
                id="newsletter-title"
                className="mt-3 font-heading text-2xl font-extrabold leading-snug tracking-tight text-ink sm:text-3xl"
              >
                New rooms, free sessions, zero spam.
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-ink/70">
                One short email each week: fresh booking slots, course drops and
                event invites — sent every Monday morning.
              </p>
            </div>

            {subscribed ? (
              <p
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-white px-6 py-5 text-center font-heading font-bold text-clay-deep ring-1 ring-clay/30"
              >
                ✓ You're subscribed — first drop lands Monday.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@campus.edu"
                  className="w-full rounded-full border border-ink/15 bg-white px-6 py-4 font-body text-base text-ink placeholder:text-ink/70 transition-all duration-200 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/40"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-clay-deep px-7 py-4 font-heading font-extrabold text-white shadow-[0_16px_36px_-18px_rgba(140,69,38,0.9)] transition-all duration-300 hover:bg-clay-dark active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
