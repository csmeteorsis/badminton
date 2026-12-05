const VARIANTS = {
  primary: "bg-clay-deep text-white hover:bg-clay-dark",
  secondary:
    "bg-white text-ink ring-1 ring-ink/20 hover:bg-sand hover:ring-clay-deep/50",
  outlineLight:
    "bg-transparent text-white ring-1 ring-white/50 hover:bg-white hover:text-ink",
  soft: "bg-sky text-clay-dark ring-1 ring-clay-deep/30 hover:bg-clay/15",
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-heading text-base font-extrabold tracking-tight transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2 focus-visible:ring-offset-cream";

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
