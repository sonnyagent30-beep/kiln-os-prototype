import { quoteLines, quotes } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Sales & quotes" };

export default function Sales() {
  const q = quotes[1];

  return (
    <>
      <PageHead
        kicker="Sales desk"
        title="Quotes"
        lede="A quote is assembled from the price book, approved by whoever the discount needs, and sent as a document the customer can accept."
      />

      <Card title="Open quotes" pad={false}>
        <table>
          <thead>
            <tr>
              <th>Quote</th>
              <th>Customer</th>
              <th>Lines</th>
              <th>Value</th>
              <th>Age</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((row) => (
              <tr key={row.id}>
                <td>
                  <strong>{row.id}</strong>
                </td>
                <td>{row.customer}</td>
                <td className="num">{row.items}</td>
                <td className="num">
                  <strong>{row.value}</strong>
                </td>
                <td className="muted">{row.age}</td>
                <td className="muted">{row.owner}</td>
                <td>
                  <Badge tone={row.tone}>{row.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid split section-gap">
        <div className="doc">
          <div className="doc-head">
            <div>
              <div className="doc-title">Quotation {q.id}</div>
              <div className="doc-meta">
                {q.customer} · prepared by {q.owner} · valid 30 days
              </div>
            </div>
            <Badge tone={q.tone}>{q.status}</Badge>
          </div>

          <table style={{ marginTop: 6 }}>
            <thead>
              <tr>
                <th>Product</th>
                <th>Pack</th>
                <th>Qty</th>
                <th>Rate</th>
                <th style={{ textAlign: "right" }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {quoteLines.map((l) => (
                <tr key={l.product + l.pack}>
                  <td>{l.product}</td>
                  <td className="muted">{l.pack}</td>
                  <td className="num">{l.qty}</td>
                  <td className="num">{l.rate}</td>
                  <td className="num" style={{ textAlign: "right" }}>
                    <strong>{l.total}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="doc-total">
            <div>
              <div className="muted" style={{ fontSize: 11.5 }}>
                Subtotal
              </div>
              <div className="doc-total-value num">₦1,507,600</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="muted" style={{ fontSize: 11.5 }}>
                Delivery
              </div>
              <div className="num" style={{ fontSize: 14 }}>
                Included
              </div>
            </div>
          </div>

          <div className="note" style={{ marginTop: 16 }}>
            <strong>Approval.</strong> The discount on this quote is 4% over the line manager&apos;s
            limit, so it is sitting with the sales head before it can be sent. Approval is recorded
            against the quote, not in a chat thread.
          </div>
        </div>

        <div className="stack">
          <Card title="Why it is held">
            <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
              A quote can only be sent once it clears the discount limit for the person who wrote it.
              Rather than silently capping the price, the system parks the quote and shows exactly who
              needs to approve it. That is the difference between a document tool and an operating
              system.
            </p>
          </Card>
          <Card title="In this prototype">
            <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
              The document is rendered from the same line items the salesperson edits — there is no
              second spreadsheet to keep in sync. Real quoting also needs the price book, customer
              credit limits and VAT treatment; all three are mocked here.
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
