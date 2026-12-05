import Reveal from "./Reveal.jsx";

/** Consistent section heading block: eyebrow, h2, optional lead paragraph. */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  id,
  className = "",
  eyebrowClass = "text-clay-dark",
}) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <Reveal className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <span className={`font-heading text-xs font-extrabold uppercase tracking-[0.2em] ${eyebrowClass}`}>
          {eyebrow}
        </span>
      )}
      <h2
        id={id}
        className="mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {lead && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
          {lead}
        </p>
      )}
    </Reveal>
  );
}
