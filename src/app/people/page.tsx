import { counts, departments } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "People" };

export default function People() {
  return (
    <>
      <PageHead
        kicker="Plant 1 · Ikeja"
        title="People"
        lede="Who works where, what they are allowed to do, and what is waiting on them. Work is routed by department and workload, not by who happens to be online."
      />

      <div className="grid g-3">
        <div className="card kpi">
          <div className="kpi-label">On the payroll</div>
          <div className="kpi-value num">{counts.headcount}</div>
          <div className="kpi-delta">across six departments</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Open items</div>
          <div className="kpi-value num">{counts.openItems}</div>
          <div className="kpi-delta">routed to a named person</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">On shift now</div>
          <div className="kpi-value num">31</div>
          <div className="kpi-delta">14 operators, 17 office</div>
        </div>
      </div>

      <div className="grid g-2 section-gap">
        {departments.map((d) => (
          <Card key={d.name} title={d.name}>
            <div className="spread" style={{ marginBottom: 10 }}>
              <div>
                <div className="row-title">Lead · {d.lead}</div>
                <div className="row-sub">
                  {d.people} people · {d.open} open {d.open === 1 ? "item" : "items"}
                </div>
              </div>
              <Badge tone={d.open > 0 ? "warn" : "good"}>
                {d.open > 0 ? `${d.open} open` : "Clear"}
              </Badge>
            </div>
            <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>{d.note}</p>
          </Card>
        ))}
      </div>

      <div className="two-col section-gap">
        <Card title="How work gets routed">
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
            A handoff names the department, and the system picks the person — someone already working
            on it, else whoever usually covers that hour, else the best record, else the fewest open
            items. Approved leave is excluded. The result is a name, not a queue, and the handoff
            carries the department so nobody has to guess where it belongs.
          </p>
        </Card>
        <Card title="The rule this enforces">
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
            One open handoff per conversation. If a task comes back with a question, it returns to the
            same thread instead of spawning a second one that nobody owns. That single rule is what
            stops the work from disappearing into a group chat.
          </p>
        </Card>
      </div>
    </>
  );
}
