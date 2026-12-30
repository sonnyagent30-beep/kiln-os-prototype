import { counts, runs } from "@/data/demo";

// Held runs first — the exception is the thing this screen exists to surface.
const order: Record<string, number> = { Held: 0, Running: 1, Complete: 2 };
const ordered = [...runs].sort((a, b) => order[a.status] - order[b.status]);
import { Badge, Bar, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Production" };

export default function Production() {
  return (
    <>
      <PageHead
        kicker="Plant 1 · Ikeja"
        title="Production schedule"
        lede="Every run on the floor, what process it is at, and what is holding it up. Runs are scheduled against a line — the date only filters what you are looking at."
      />

      <div className="grid g-4">
        <div className="card kpi">
          <div className="kpi-label">Runs today</div>
          <div className="kpi-value num">{counts.runsToday}</div>
          <div className="kpi-delta">scheduled against three lines</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Running</div>
          <div className="kpi-value num">{counts.runsOpen - counts.runsHeld}</div>
          <div className="kpi-delta">across 3 lines</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Held</div>
          <div className="kpi-value num">{counts.runsHeld}</div>
          <div className="kpi-delta">waiting on raw material</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Complete</div>
          <div className="kpi-value num">{counts.runsComplete}</div>
          <div className="kpi-delta">all passed QC</div>
        </div>
      </div>

      <div className="stack section-gap">
        {ordered.map((r) => (
          <section className="card" key={r.id}>
            <div className="card-head">
              <div className="inline">
                <span className="card-title">{r.id}</span>
                <span className="mono">{r.batch}</span>
              </div>
              <div className="inline">
                <Badge tone={r.tone}>{r.status}</Badge>
                <span className="num muted" style={{ fontSize: 12 }}>
                  {r.qty}
                </span>
              </div>
            </div>
            <div className="card-body">
              <div className="spread" style={{ marginBottom: 10 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{r.product}</div>
                  <div className="muted" style={{ fontSize: 12, marginTop: 2 }}>
                    {r.process} · {r.line} · operator {r.operator}
                  </div>
                </div>
                <span className="num muted" style={{ fontSize: 12 }}>
                  {r.progress}%
                </span>
              </div>

              <Bar
                value={r.progress}
                tone={r.tone === "good" ? "good" : r.tone === "warn" ? "warn" : "info"}
              />

              <div className="note" style={{ marginTop: 14 }}>
                <strong>Note.</strong> {r.note}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="two-col section-gap">
        <Card title="How scheduling works here">
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
            A run is scheduled against a line, not a date. When a line frees up, the next run in the
            queue moves in automatically and the operator gets the batch sheet. If something blocks a
            run — raw material, a QC hold, a filling fault — it is marked <strong>held</strong> with
            the reason attached, so the schedule never quietly lies about what is happening.
          </p>
        </Card>
        <Card title="Status is not the same as process">
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
            Dispersion, bead milling and filling are <strong>processes</strong>. Running, held and
            complete are <strong>statuses</strong>. They answer different questions, so they get
            different columns — merging them into one label is how a schedule stops being readable.
          </p>
        </Card>
      </div>
    </>
  );
}
