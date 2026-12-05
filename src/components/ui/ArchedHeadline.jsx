/**
 * Giant arched display headline (CompetX-style) rendered on an SVG text path.
 * The visible glyphs live in an aria-hidden SVG; the real heading text is
 * provided by a visually-hidden span so screen readers and SEO get clean copy.
 */
export default function ArchedHeadline({ text = "READY. SET. BAT.", id = "hero-title" }) {
  return (
    <h1 id={id} className="relative z-10 mx-auto -mb-6 w-full max-w-4xl px-4 sm:-mb-12">
      <span className="sr-only">Ready. Set. Bat. — book your room and just play at once.</span>
      <svg
        viewBox="0 -40 1200 310"
        className="h-auto w-full drop-shadow-[0_18px_30px_rgba(29,33,86,0.35)]"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <path id="bat-arc" d="M 20 255 Q 600 -70 1180 255" fill="none" />
          <linearGradient id="bat-arc-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3a49a8" />
            <stop offset="45%" stopColor="#1d2156" />
            <stop offset="100%" stopColor="#3a49a8" />
          </linearGradient>
        </defs>
        <text
          fontFamily="Anton, Nunito, sans-serif"
          fontSize="148"
          fontStyle="normal"
          fill="url(#bat-arc-fill)"
          letterSpacing="6"
        >
          <textPath href="#bat-arc" startOffset="50%" textAnchor="middle">
            {text}
          </textPath>
        </text>
      </svg>
    </h1>
  );
}
