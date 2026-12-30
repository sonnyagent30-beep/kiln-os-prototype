import type { Tone } from "@/data/demo";

export function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

export function Bar({ value, tone = "info" }: { value: number; tone?: "info" | "good" | "warn" }) {
  return (
    <div className={`bar ${tone === "info" ? "" : tone}`} role="img" aria-label={`${value}% complete`}>
      <i style={{ width: `${value}%` }} />
    </div>
  );
}

export function PageHead({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="page-head">
      <div className="page-kicker">{kicker}</div>
      <h1 className="page-title">{title}</h1>
      {lede && <p className="page-lede">{lede}</p>}
    </div>
  );
}

export function Card({
  title,
  action,
  children,
  pad = true,
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  pad?: boolean;
}) {
  return (
    <section className="card">
      {title && (
        <div className="card-head">
          <div className="card-title">{title}</div>
          {action}
        </div>
      )}
      <div className={pad ? "card-body" : ""}>{children}</div>
    </section>
  );
}
