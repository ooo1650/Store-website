import Link from "next/link";

export function InfoPage({ title, lede, children }: { title: string; lede?: string; children: React.ReactNode }) {
  return (
    <div className="sf-wrap" style={{ display: "grid", gap: 32 }}>
      <header className="sf-page-head">
        <nav aria-label="Breadcrumb">
          <ol className="sf-crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1 className="ps-display">{title}</h1>
        {lede && <p className="sf-lede">{lede}</p>}
      </header>
      {children}
    </div>
  );
}
