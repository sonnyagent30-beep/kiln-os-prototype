import Link from "next/link";
import { activity, counts, loads, naira, quotes, runs, stock } from "@/data/demo";
import { Badge, Bar, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Overview" };

export default function Overview() {
  // Every figure on this screen comes from the data, so the summary sentence
  // and the KPI cards cannot disagree with the tables below them.
  const kpis = [
    {
      label: "Runs today",
      value: String(counts.runsToday),
      delta: `${counts.runsOpen} open · ${counts.runsHeld} held`,
    },
    {
      label: "Open quotes",
      value: String(counts.quotesOpen),
      delta: `${naira(counts.quotesOpenValue)} in play`,
    },
    {
      label: "Below reorder",
      value: String(counts.stockLow),
      delta: "purchase request needed",
    },
    {
      label: "Loads today",
      value: String(counts.loadsToday),
      delta: `${counts.loadsDelivered} delivered · ${counts.loadsToday - counts.loadsDelivered} outstanding`,
    },
  ];

  const needsAttention = stock.filter((s) => s.status !== "OK");
  const outstanding = loads.filter((l) => l.status !== "Delivered");

  const sitrep = [
    `${counts.runsOpen} production ${counts.runsOpen === 1 ? "run" : "runs"} still open`,
    `${counts.stockLow} ${counts.stockLow === 1 ? "line" : "lines"} below reorder point`,
    counts.loadsAwaiting > 0
      ? `${counts.loadsAwaiting} ${counts.loadsAwaiting === 1 ? "load" : "loads"} without a driver`
      : "every load has a driver",
  ];

  return (
    <>
      <PageHead
        kicker="Tuesday 29 December"
        title="Good morning, Amara"
        lede={`${sitrep[0]}, ${sitrep[1]}, and ${sitrep[2]}.`}
      />

      <div className="grid g-4">
        {kpis.map((k) => (
          <div className="card kpi" key={k.label}>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value num">{k.value}</div>
            <div className="kpi-delta">{k.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid split section-gap">
        <Card
          title="Production today"
          action={
            <Link href="/production" className="card-link">
              Open schedule →
            </Link>
          }
          pad={false}
        >
          <table>
            <thead>
              <tr>
                <th>Run</th>
                <th>Product</th>
                <th>Process</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((r) => (
                <tr key={r.id}>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <strong>{r.id}</strong>
                    <div className="mono">{r.batch}</div>
                  </td>
                  <td>{r.product}</td>
                  <td className="muted" style={{ whiteSpace: "nowrap" }}>
                    {r.process} · {r.line}
                  </td>
                  <td style={{ minWidth: 110 }}>
                    <div className="inline">
                      <Bar
                        value={r.progress}
                        tone={r.tone === "good" ? "good" : r.tone === "warn" ? "warn" : "info"}
                      />
                      <span className="num muted" style={{ fontSize: 11 }}>
                        {r.progress}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <Badge tone={r.tone}>{r.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="stack">
          <Card
            title={`Below reorder · ${needsAttention.length}`}
            action={
              <Link href="/stock" className="card-link">
                Stores →
              </Link>
            }
          >
            {needsAttention.map((s) => (
              <div className="row" key={s.code}>
                <div className="row-main">
                  <div className="row-title">{s.name}</div>
                  <div className="row-sub">
                    <span className="mono">{s.code}</span> · {s.group} · {s.cover} of cover
                  </div>
                </div>
                <Badge tone={s.tone}>{s.status}</Badge>
              </div>
            ))}
          </Card>

          <Card
            title={`Not yet delivered · ${outstanding.length}`}
            action={
              <Link href="/delivery" className="card-link">
                Dispatch →
              </Link>
            }
          >
            {outstanding.map((l) => (
              <div className="row" key={l.id}>
                <div className="row-main">
                  <div className="row-title">{l.customer}</div>
                  <div className="row-sub">
                    {l.route} · {l.driver === "Unassigned" ? "no driver" : l.driver}
                  </div>
                </div>
                <Badge tone={l.tone}>{l.status}</Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>

      <div className="grid split section-gap">
        <Card
          title="Quote pipeline"
          action={
            <Link href="/sales" className="card-link">
              Sales →
            </Link>
          }
          pad={false}
        >
          <table>
            <thead>
              <tr>
                <th>Quote</th>
                <th>Customer</th>
                <th>Value</th>
                <th>Owner</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => (
                <tr key={q.id}>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <strong>{q.id}</strong>
                    <div className="mono">{q.age} old</div>
                  </td>
                  <td>{q.customer}</td>
                  <td className="num">
                    <strong>{q.value}</strong>
                  </td>
                  <td className="muted">{q.owner}</td>
                  <td>
                    <Badge tone={q.tone}>{q.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Activity">
          {activity.map((a) => (
            <div className="row" key={a.time + a.text}>
              <div className="row-main">
                <div className="row-title" style={{ fontWeight: 500 }}>
                  {a.text}
                </div>
                <div className="row-sub">{a.who}</div>
              </div>
              <span className="mono">{a.time}</span>
            </div>
          ))}
        </Card>
      </div>

      <div className="proto-callout section-gap">
        <strong>What you are looking at.</strong> This is a front-end prototype of Kiln OS — a design
        concept, not a live system. Northline Paints, its people, orders and figures are invented so
        the screens have something realistic to show. No button here changes real data.
      </div>
    </>
  );
}
