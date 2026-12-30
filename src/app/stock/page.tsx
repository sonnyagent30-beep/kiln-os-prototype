import { counts, stock } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Stores" };

export default function Stock() {
  const low = stock.filter((s) => s.status !== "OK");

  return (
    <>
      <PageHead
        kicker="Plant 1 · Ikeja"
        title="Stores"
        lede="Raw material, packaging and finished goods in one book. Every line carries a reorder point and the days of cover it has left."
      />

      <div className="grid g-3">
        <div className="card kpi">
          <div className="kpi-label">Lines tracked</div>
          <div className="kpi-value num">{counts.stockLines}</div>
          <div className="kpi-delta">across three stores</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Below reorder</div>
          <div className="kpi-value num">{low.length}</div>
          <div className="kpi-delta">purchase request needed</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Last cycle count</div>
          <div className="kpi-value num">11</div>
          <div className="kpi-delta">Nov · 0.4% variance</div>
        </div>
      </div>

      <Card title="Stock on hand" pad={false}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Item</th>
                <th>On hand</th>
                <th>Reorder at</th>
                <th>Cover</th>
                <th>Group</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stock.map((s) => (
                <tr key={s.code}>
                  <td className="mono">{s.code}</td>
                  <td>
                    <strong>{s.name}</strong>
                  </td>
                  <td className="num">{s.onHand}</td>
                  <td className="num muted">{s.reorder}</td>
                  <td className="num">{s.cover}</td>
                  <td className="muted">{s.group}</td>
                  <td>
                    <Badge tone={s.tone}>{s.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="two-col section-gap">
        <Card title="What happens when a line drops">
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
            Crossing the reorder point raises a purchase request against the item, which someone in
            stores reviews and releases to the supplier. The request carries the suggested quantity
            from the usage rate, not a guess. Until it is released, the line shows as <strong>low</strong>{" "}
            on every screen that reads stock.
          </p>
        </Card>
        <Card title="Why cover days matter more than quantity">
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
            &ldquo;1,240 kg&rdquo; tells you nothing on its own. Fourteen days of cover tells the
            production planner whether next week&apos;s runs can happen. Every line here shows both,
            because the second one is the one decisions are made on.
          </p>
        </Card>
      </div>
    </>
  );
}
