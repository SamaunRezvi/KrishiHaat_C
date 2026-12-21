"use client";

import { useCallback, useEffect, useState } from "react";
import { api, errorMessage } from "@/lib/api";

interface Result<T> {
  key: string;
  data: T | null;
  error: string;
}

// Loads one protected endpoint and exposes loading, error and reload.
export function useApi<T>(path: string | null) {
  const [tick, setTick] = useState(0);
  const [result, setResult] = useState<Result<T> | null>(null);
  const key = `${path}|${tick}`;

  useEffect(() => {
    if (!path) return;
    let stale = false;
    api<T>(path, { auth: true })
      .then((data) => !stale && setResult({ key, data, error: "" }))
      .catch((e) => !stale && setResult({ key, data: null, error: errorMessage(e) }));
    return () => {
      stale = true;
    };
  }, [path, key]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  // Keep showing the last data while a reload runs, so tables do not flash.
  const loading = Boolean(path) && result?.key !== key && !result?.data;

  return { data: result?.data ?? null, loading, error: result?.key === key ? result.error : "", reload };
}
