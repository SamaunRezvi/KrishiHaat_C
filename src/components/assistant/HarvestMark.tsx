// Assistant mark: a chat bubble with a ripe mango inside, so it reads as a
// harvest helper you can talk to. The bubble uses currentColor; the mango
// keeps its own ripe colours.
export default function HarvestMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="khMango" x1="8" y1="7" x2="16" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f6c445" />
          <stop offset="0.6" stopColor="#f0a32e" />
          <stop offset="1" stopColor="#e4831f" />
        </linearGradient>
      </defs>
      <path
        d="M4 11.3C4 7.8 7.6 5 12 5s8 2.8 8 6.3-3.6 6.3-8 6.3c-.9 0-1.8-.1-2.6-.3L5 19.2l.9-2.9C4.7 15.1 4 13.3 4 11.3Z"
        fill="currentColor"
      />
      <path
        d="M14.9 9.1c.9.9 1.2 2.3.7 3.6-.6 1.6-2.3 2.7-4.1 2.6-1.3-.1-2.4-.8-2.8-1.9-.5-1.3.1-2.8 1.4-3.7 1.6-1.2 3.7-1.3 4.8-.6Z"
        fill="url(#khMango)"
      />
      <path d="M13.4 9.3c.9-.9 1.9-1.4 2.6-1.2" stroke="#2f6b43" strokeWidth="1" strokeLinecap="round" />
      <path d="M15.9 8.1c.5-.5 1.1-.6 1.6-.3-.1.6-.5 1-1.1 1.1" fill="#3f8a56" />
      <circle cx="11" cy="11.6" r="0.9" fill="#fff" opacity="0.65" />
    </svg>
  );
}
