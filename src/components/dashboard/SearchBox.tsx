"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

// Waits for a short pause in typing before telling the page, so the API is not hit on every key.
export default function SearchBox({ placeholder, onSearch }: { placeholder: string; onSearch: (value: string) => void }) {
  const [text, setText] = useState("");

  useEffect(() => {
    const id = setTimeout(() => onSearch(text.trim()), 350);
    return () => clearTimeout(id);
  }, [text, onSearch]);

  return (
    <div className="relative w-full max-w-sm">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="field pl-10" />
    </div>
  );
}
