export interface LegalSection {
  heading: string;
  body: string[];
}

export default function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <section className="container-page section">
      <div className="mx-auto max-w-3xl">
        <h1 className="section-title">{title}</h1>
        <p className="mt-2 text-sm text-muted">Last updated: {updated}</p>
        <p className="mt-6 text-lg leading-relaxed text-muted">{intro}</p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-2xl font-semibold text-forest-900">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 leading-relaxed text-ink">{p}</p>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-12 text-sm text-muted">
          Questions? Write to <a href="mailto:samaunrezvi9@gmail.com" className="font-semibold text-forest-700 hover:underline">samaunrezvi9@gmail.com</a>.
        </p>
      </div>
    </section>
  );
}
