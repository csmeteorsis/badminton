import { useState } from "react";

const FALLBACK = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
     <rect width="800" height="600" fill="#EFE7DB"/>
     <circle cx="640" cy="130" r="95" fill="#C96F4A" opacity="0.30"/>
     <circle cx="150" cy="480" r="130" fill="#C96F4A" opacity="0.18"/>
     <text x="50%" y="53%" font-family="Nunito, sans-serif" font-size="56" font-weight="800" fill="#2E2A26" text-anchor="middle">BAT</text>
   </svg>`
)}`;

/**
 * Responsive image with a graceful branded fallback if the remote asset fails.
 */
export default function SmartImage({ src, alt, className = "", imgClassName = "", loading = "lazy" }) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => currentSrc !== FALLBACK && setCurrentSrc(FALLBACK)}
      className={`${className} ${imgClassName}`}
    />
  );
}
