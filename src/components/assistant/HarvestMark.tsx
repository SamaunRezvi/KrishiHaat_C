// Assistant mark: a chat bubble with a small leaf inside, so it reads as a
// harvest helper you can talk to. The whole mark uses currentColor.
export default function HarvestMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 11.5C4 7.9 7.6 5 12 5s8 2.9 8 6.5-3.6 6.5-8 6.5c-.9 0-1.8-.1-2.6-.3L5 19.5l.9-3C4.7 15.3 4 13.5 4 11.5Z"
        fill="currentColor"
      />
      <path
        d="M12 14.2c-1.7 0-3-1.2-3-3 0-1.6 1.3-2.9 3-3.2-.1 1.1.2 2 .9 2.6.6.6 1.5.9 2.6.9-.3 1.7-1.6 2.9-3.5 2.7Z"
        fill="#2f6b43"
      />
      <path d="M12 11.2v2.8" stroke="#2f6b43" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}
