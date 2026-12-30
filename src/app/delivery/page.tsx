import { loads } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Dispatch" };

export default function Dispatch() {
  return (
    <>
      <PageHead
        kicker="Plant 1 · Ikeja"
        title="Dispatch"
        lede="Delivery notes, the truck they are on, and who is driving. A load cannot leave the gate without a driver and a signed note."
      />

      <Card title="Today's loads" pad={false}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Note</th>
                <th>Customer</th>
                <th>Route</th>
                <th>Driver</th>
                <th>Vehicle</th>
                <th>Stops</th>
                <th>ETA</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loads.map((l) => (
                <tr key={l.id}>
                  <td>
                    <strong>{l.id}</strong>
                  </td>
                  <td>{l.customer}</td>
                  <td className="muted">{l.route}</td>
                  <td>{l.driver === "Unassigned" ? <span style={{ color: "var(--warn)" }}>Unassigned</span> : l.driver}</td>
                  <td className="muted">{l.truck}</td>
                  <td className="num">{l.stops}</td>
                  <td className="num">{l.eta}</td>
                  <td>
                    <Badge tone={l.tone}>{l.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="two-col section-gap">
        <Card title="The one that needs a decision">
          <div className="row" style={{ paddingTop: 0 }}>
            <div className="row-main">
              <div className="row-title">DO-5524 · Oscillo Properties</div>
              <div className="row-sub">Ikeja → Anthony · 1 stop · Truck 3 is free</div>
            </div>
            <Badge tone="warn">Awaiting driver</Badge>
          </div>
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7, marginTop: 12 }}>
            Tunde is on DO-5521 until 14:20 and can take it after. Chidi is loading DO-5523 until
            13:00 and could take it now, but that pushes his own route. Either answer is defensible —
            the point is that the gap is visible rather than discovered at 17:00 when the customer
            calls.
          </p>
        </Card>
        <Card title="What this screen is not">
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
            There is no live vehicle tracking here and no proof-of-delivery photo capture. Those need
            a driver app and a data connection on the road, which is a different build from this
            prototype. What it does show is the handoff: note, truck, driver, and whether the three
            agree with each other.
          </p>
        </Card>
      </div>
    </>
  );
}
