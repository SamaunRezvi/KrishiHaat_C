"use client";

import { useLang } from "./useLang";
import type { Key } from "./dictionary";

// Lets server rendered pages show translated text.
export default function T({ k }: { k: Key }) {
  const { t } = useLang();
  return <>{t(k)}</>;
}
