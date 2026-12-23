export const taka = (n: number) => `৳${Math.round(n).toLocaleString("en-BD")}`;

export const formatDate = (d: string | Date) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

// Small joining words stay lower case unless they open the title; units keep their usual form.
const SMALL = new Set(["a", "an", "and", "at", "by", "for", "from", "in", "of", "on", "or", "the", "to", "with"]);
const KEEP = new Set(["kg", "g", "ml"]);

// Operators often type titles in lower case, so titles are shown in title case everywhere.
export const titleCase = (s: string) => {
  let first = true;
  return s.replace(/[A-Za-z][A-Za-z']*/g, (w) => {
    const lower = w.toLowerCase();
    const out = KEEP.has(lower) || (!first && SMALL.has(lower)) ? lower : w[0].toUpperCase() + w.slice(1);
    first = false;
    return out;
  });
};

export const harvestPassed = (d: string) => new Date(d).getTime() <= Date.now();
