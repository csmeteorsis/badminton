const VARIANTS = {
  primary:
    "bg-clay-deep text-white shadow-[0_16px_36px_-18px_rgba(140,69,38,0.9)] hover:bg-clay-dark hover:shadow-[0_22px_44px_-18px_rgba(140,69,38,0.95)]",
  secondary:
    "bg-white text-ink ring-1 ring-ink/15 hover:bg-sand hover:ring-ink/30 hover:shadow-[0_16px_36px_-24px_rgba(46,42,38,0.6)]",
  outlineLight:
    "bg-transparent text-cream ring-1 ring-cream/40 hover:bg-cream hover:text-ink",
  soft: "bg-clay/15 text-clay-dark ring-1 ring-clay/30 hover:bg-clay/25",
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-heading text-base font-extrabold tracking-tight transition-all duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2 focus-visible:ring-offset-cream";

/**
 * The site's call-to-action button. Renders an <a> when `href` is provided,
 * otherwise a <button> — same look, same accessible focus ring.
 */
export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const classes = `${BASE} ${VARIANTS[variant] || VARIANTS.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
