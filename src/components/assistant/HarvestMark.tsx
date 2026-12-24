// Assistant mark: a ripe mango with a soft chat-bubble tail, so it reads as the
// KrishiHaat harvest helper you can talk to. The mango carries its own ripe
// colours; the small tail uses currentColor to sit on any button.
export default function HarvestMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="khMangoBody" cx="0.38" cy="0.34" r="0.78">
          <stop offset="0" stopColor="#ffd766" />
          <stop offset="0.45" stopColor="#f6b73c" />
          <stop offset="0.8" stopColor="#ef9a2a" />
          <stop offset="1" stopColor="#df7d1d" />
        </radialGradient>
      </defs>

      {/* Chat-bubble tail, so the mark still reads as "talk to me". */}
      <path d="M7.4 18.6c-1 .5-2.2.7-3.4.6.8-.7 1.2-1.5 1.3-2.4Z" fill="currentColor" />

      {/* Mango body, tilted like a real fruit. */}
      <path
        d="M15.7 5.9c2.6 1.1 4 3.8 3.5 6.6-.6 3.4-3.7 6-7.1 6-2.8 0-5-1.8-5.4-4.4-.4-2.7 1.1-5.4 3.8-6.9 1.9-1.1 3.7-1.4 5.2-1.3Z"
        fill="url(#khMangoBody)"
      />
      {/* Shaded underside for depth. */}
      <path
        d="M12.1 18.5c-2.8 0-5-1.8-5.4-4.4-.1-.8 0-1.6.3-2.4.2 2.9 2.4 5.3 5.6 5.6 1.9.2 3.7-.5 5-1.7-1.3 1.8-3.3 2.9-5.5 2.9Z"
        fill="#c96a14"
        opacity="0.45"
      />
      {/* Glossy highlight. */}
      <ellipse cx="10.4" cy="9.6" rx="1.9" ry="1.2" fill="#fff" opacity="0.55" transform="rotate(-32 10.4 9.6)" />

      {/* Stem and a small leaf at the top. */}
      <path d="M15.6 6.1c.6-1 1.5-1.6 2.5-1.6" stroke="#5a3b1f" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M17.8 4.2c1 -.5 2 -.4 2.7 .2-.5 .9-1.4 1.3-2.4 1.1-.3-.4-.4-.9-.3-1.3Z" fill="#3f8a56" />
    </svg>
  );
}
