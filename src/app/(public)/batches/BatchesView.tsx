"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SearchX, X } from "lucide-react";
import BatchCard from "@/components/BatchCard";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import { CardGridSkeleton } from "@/components/ui/Skeleton";
import { useLang } from "@/i18n/useLang";
import { api, errorMessage } from "@/lib/api";
import { CATEGORIES, DISTRICTS } from "@/lib/constants";
import type { BatchPage } from "@/lib/types";

import type { Key } from "@/i18n/dictionary";

const SORTS: { value: string; label: Key }[] = [
  { value: "latest", label: "batches.sort.latest" },
  { value: "price-asc", label: "batches.sort.priceAsc" },
  { value: "price-desc", label: "batches.sort.priceDesc" },
  { value: "harvest-soonest", label: "batches.sort.harvest" },
];

export default function BatchesView() {
  const router = useRouter();
  const { t, L } = useLang();
  const pathname = usePathname();
  const params = useSearchParams();
  const query = params.toString();

  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const district = params.get("district") || "";
  const sort = params.get("sort") || "latest";

  const [text, setText] = useState(search);
  const [prevSearch, setPrevSearch] = useState(search);
  const [result, setResult] = useState<{ query: string; data: BatchPage | null; error: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // The URL is the single source of truth, so a reload keeps the same results.
  function update(changes: Record<string, string>, keepPage = false) {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v && !(k === "sort" && v === "latest")) next.set(k, v);
      else next.delete(k);
    }
    if (!keepPage) next.delete("page");
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  // When the URL changes from outside (like Clear filters), the box follows it.
  if (search !== prevSearch) {
    setPrevSearch(search);
    setText(search);
  }

  useEffect(() => {
    let cancelled = false;
    const q = new URLSearchParams(query);
    q.set("limit", "9");
    api<BatchPage>(`/batches?${q.toString()}`)
      .then((data) => !cancelled && setResult({ query, data, error: "" }))
      .catch((e) => !cancelled && setResult({ query, data: null, error: errorMessage(e) }));
    return () => {
      cancelled = true;
    };
  }, [query]);

  const loading = result?.query !== query;
  const data = result?.data ?? null;
  const error = result && !loading ? result.error : "";

  function onSearch(value: string) {
    setText(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => update({ search: value.trim() }), 400);
  }

  const hasFilters = Boolean(search || category || district || sort !== "latest");

  return (
    <div>
      <div className="card grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={text}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={t("batches.search")}
            aria-label="Search batches"
            className="field pl-10"
          />
        </div>
        <select aria-label="Category" value={category} onChange={(e) => update({ category: e.target.value })} className="field">
          <option value="">{t("batches.allCategories")}</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{L.category(c)}</option>)}
        </select>
        <select aria-label="District" value={district} onChange={(e) => update({ district: e.target.value })} className="field">
          <option value="">{t("batches.allDistricts")}</option>
          {DISTRICTS.map((d) => <option key={d} value={d}>{L.district(d)}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => update({ sort: e.target.value })} className="field">
          {SORTS.map((s) => <option key={s.value} value={s.value}>{t(s.label)}</option>)}
        </select>
      </div>

      {hasFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {[
            search && { key: "search", label: `${t("batches.searchLabel")}: ${search}` },
            category && { key: "category", label: L.category(category) },
            district && { key: "district", label: L.district(district) },
            sort !== "latest" && { key: "sort", label: t(SORTS.find((s) => s.value === sort)?.label || "batches.sort.latest") },
          ]
            .filter((c): c is { key: string; label: string } => Boolean(c))
            .map((c) => (
              <button key={c.key} onClick={() => update({ [c.key]: "" })} className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold text-forest-700 hover:bg-forest-50" aria-label={`Remove filter ${c.label}`}>
                {c.label} <X className="h-3.5 w-3.5" />
              </button>
            ))}
          <button onClick={() => router.push(pathname)} className="text-xs font-semibold text-clay-500 hover:underline">{t("batches.clearAll")}</button>
        </div>
      )}

      <div className="mt-8">
        {loading && !data ? (
          <CardGridSkeleton count={9} />
        ) : error ? (
          <EmptyState title="Could not load batches" text={error} action={<button className="btn-primary" onClick={() => router.refresh()}>Try again</button>} />
        ) : data && data.batches.length ? (
          <>
            <h2 className="sr-only">Harvest batch results</h2>
            <p className="mb-4 text-sm text-muted">{L.bn ? `${L.num(data.total)} ${t("batches.found")}` : `${data.total} batch${data.total === 1 ? "" : "es"} found`}</p>
            <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${loading ? "opacity-60" : ""}`}>
              {data.batches.map((b, i) => <BatchCard key={b._id} batch={b} index={i} />)}
            </div>
            <Pagination page={data.page} totalPages={data.totalPages} onChange={(p) => update({ page: String(p) }, true)} />
          </>
        ) : (
          <div className="card flex flex-col items-center px-6 py-14 text-center">
            <SearchX className="h-10 w-10 text-forest-500" />
            <h3 className="mt-4 text-lg font-semibold text-forest-900">{t("batches.none.title")}</h3>
            <p className="mt-1 max-w-sm text-sm text-muted">{t("batches.none.text")}</p>
            {hasFilters && (
              <button className="btn-primary mt-5" onClick={() => router.push(pathname)}>{t("batches.clear")}</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
