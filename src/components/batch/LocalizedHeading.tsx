"use client";

import { useLang } from "@/i18n/useLang";
import type { Batch } from "@/lib/types";

// Crop, category and title for the batch page, in the chosen language.
export function CropLine({ batch }: { batch: Pick<Batch, "cropName" | "category"> }) {
  const { L } = useLang();
  return <>{L.crop(batch.cropName)} &middot; {L.category(batch.category)}</>;
}

export function BatchTitle({ batch }: { batch: Pick<Batch, "title" | "titleBn"> }) {
  const { L } = useLang();
  return <>{L.title(batch)}</>;
}

export function CropName({ name }: { name: string }) {
  const { L } = useLang();
  return <>{L.crop(name)}</>;
}
