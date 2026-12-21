"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <h1 className="text-3xl font-semibold text-forest-900">Something went wrong</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">The page could not load. This is usually a short network problem, so please try again.</p>
        <button onClick={reset} className="btn-primary mt-6">Try again</button>
      </div>
    </div>
  );
}
