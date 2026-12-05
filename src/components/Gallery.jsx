import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import SmartImage from "./ui/SmartImage.jsx";

const SHOTS = [
  {
    src: "https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?auto=format&fit=crop&w=900&q=70",
    alt: "Two students rallying across the net during a morning session",
    caption: "Morning doubles · Court 3",
  },
  {
    src: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=70",
    alt: "A ball resting on the painted lines of a warm terracotta court",
    caption: "Court ready · Friday open night",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=70",
    alt: "A group class warming up together in the studio",
    caption: "Freshers' welcome session",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=70",
    alt: "Students training together in the BAT room",
    caption: "Doubles clinic · Tuesdays",
  },
  {
    src: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=900&q=70",
    alt: "Players shaking hands at the net after a friendly match",
    caption: "Inter-college cup · Final",
  },
  {
    src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=70",
    alt: "Evening crowd cheering courtside at a BAT event",
    caption: "Sunset social · Riverside room",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="scroll-mt-24 bg-sand/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="gallery-title"
          eyebrow="From the community"
          title="This week at BAT"
          lead="Real sessions, real students. Here is a glimpse of what your booking gets you."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SHOTS.map((shot, i) => (
            <Reveal
              as="li"
              key={shot.src}
              delay={(i % 3) * 90}
              className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <figure className="group relative overflow-hidden rounded-[1.75rem] bg-white shadow-[0_26px_60px_-45px_rgba(46,42,38,0.7)] ring-1 ring-ink/10">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SmartImage
                    src={shot.src}
                    alt={shot.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent p-5 pt-12 font-heading text-sm font-bold text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                  {shot.caption}
                </figcaption>
                {/* Touch devices: keep the caption readable without hover */}
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 font-heading text-xs font-bold text-cream sm:hidden">
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
