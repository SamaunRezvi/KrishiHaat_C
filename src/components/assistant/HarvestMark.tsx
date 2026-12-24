// A small harvest mark for the assistant: a sprout with two leaves and a fruit.
// Leaves and stem take currentColor; the fruit keeps the mango accent.
export default function HarvestMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 21v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 14c-1.8 0-5-1-5-4.3C9.7 9.2 12 10.6 12 14Z" fill="currentColor" />
      <path d="M12 12.2c0-2.3 1.7-4.8 5-4.8 0 3.3-2.6 4.8-5 4.8Z" fill="currentColor" />
      <circle cx="12" cy="6.3" r="3.1" fill="#f5b53f" />
      <path d="M12 3.6c.9.3 1.3 1 1.3 1.8" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}
