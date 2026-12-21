import type { ReactNode } from "react";

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
}

// Plain table on wide screens. The wrapper scrolls sideways on small screens.
export default function DataTable<T>({ columns, rows, rowKey }: { columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-forest-50 text-xs uppercase tracking-wide text-forest-700">
          <tr>
            {columns.map((c) => <th key={c.header} className={`px-4 py-3 font-semibold ${c.className || ""}`}>{c.header}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={rowKey(row)} className="hover:bg-paper">
              {columns.map((c) => <td key={c.header} className={`px-4 py-3 align-middle ${c.className || ""}`}>{c.cell(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
