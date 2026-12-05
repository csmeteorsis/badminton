import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";

/** Mid-page call to action — the "book room now" nudge between sections. */
export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden="true"
              className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-clay/30 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-clay/20 blur-2xl"
            />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-clay-soft">
                No membership, no waiting
              </p>
              <h2
                id="cta-title"
                className="mt-4 font-heading text-3xl font-black leading-tight tracking-tight text-cream sm:text-5xl"
              >
                Just play at once.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/75 sm:text-lg">
                Your room is two taps away. Pick a slot, bring your crew, and
                let the rest sort itself out.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#register" className="px-8 py-4 text-lg">
                  book room now
                </Button>
                <Button href="#faq" variant="outlineLight" className="px-8 py-4 text-lg">
                  Read the FAQ
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
