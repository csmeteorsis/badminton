import Counter from "./ui/Counter.jsx";
import Reveal from "./ui/Reveal.jsx";

const STATS = [
  { end: 2400, suffix: "+", label: "rooms booked this term" },
  { end: 18, suffix: "", label: "session classes each week" },
  { end: 96, suffix: "%", label: "students who rebook" },
  { end: 12, suffix: "", label: "minutes average booking time" },
];

export default function Stats() {
  return (
    <section aria-label="BAT in numbers" className="pb-6 sm:pb-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <ul className="grid grid-cols-2 gap-6 rounded-[2rem] bg-white px-6 py-8 shadow-[0_30px_60px_-45px_rgba(46,42,38,0.6)] ring-1 ring-ink/10 sm:gap-8 sm:px-10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <li
                key={stat.label}
                className="flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <span className="font-heading text-4xl font-black tracking-tight text-clay-deep sm:text-5xl">
                  <Counter end={stat.end} suffix={stat.suffix} />
                </span>
                <span className="mt-2 text-sm leading-snug text-ink/70">
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
