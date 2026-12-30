import Link from "next/link";
import { brand } from "@/data/demo";
import { Card, PageHead } from "@/components/ui";

export const metadata = { title: "About this prototype" };

const built = [
  ["Overview", "One screen with the numbers that start the day, and the three things that need a decision."],
  ["Production", "Runs on the floor, stage by stage, with holds carrying a reason instead of silence."],
  ["Sales & quotes", "A quote assembled from line items, parked when it needs approval, rendered as a document."],
  ["Stores", "Stock with reorder points and days of cover — the number decisions are actually made on."],
  ["Dispatch", "Delivery notes, trucks and drivers, with the gaps visible before the customer calls."],
  ["People", "Departments, workload and how a handoff becomes a named person."],
];

const notBuilt = [
  ["No back end", "There is no server, database or authentication. Every figure is a constant in a file."],
  ["No integrations", "No machinery, no barcode scanning, no payment gateway, no vehicle tracking."],
  ["No real data", "The company, its people, customers and numbers are invented for the demo."],
  ["No permissions", "Roles are shown as a concept; nothing here is actually gated."],
];

export default function About() {
  return (
    <>
      <PageHead
        kicker="Prototype"
        title="About this prototype"
        lede={`${brand.productLine} is a front-end concept. It exists to show how the screens fit together — not to represent a system anyone is running.`}
      />

      <div className="proto-callout" style={{ marginBottom: 18 }}>
        <strong>Read this first.</strong> {brand.prototypeNote} There is no login, no database and no
        way to change anything. Every name, order and figure on every screen is fictional.
      </div>

      <Card title="What is in the prototype" pad={false}>
        <table>
          <thead>
            <tr>
              <th>Screen</th>
              <th>What it demonstrates</th>
            </tr>
          </thead>
          <tbody>
            {built.map(([name, desc]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid g-2 section-gap">
        <Card title="What is deliberately not in it">
          <ul>
            {notBuilt.map(([name, desc]) => (
              <li key={name} className="row" style={{ alignItems: "flex-start" }}>
                <div className="row-main">
                  <div className="row-title">{name}</div>
                  <div className="row-sub" style={{ lineHeight: 1.6, marginTop: 3 }}>
                    {desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <div className="stack">
          <Card title="One OS, many factories">
            <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
              Kiln is a general manufacturing operating system, not a paint product. Northline Paints is
              simply the demo tenant — the same screens would serve a food producer or an assembler with
              different routing, units and compliance rules. The paint vocabulary is there to make the
              workflows concrete, not to tie the product to one industry.
            </p>
          </Card>

          <Card title="Why it is a prototype">
            <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
              An operating system is hard to evaluate from a screenshot and impossible to evaluate
              from a description. The interesting decisions — where a hold is recorded, what a quote
              looks like when it needs approval, how a handoff becomes a name — only show up when you
              can move through the screens in order. That is what this is for.
            </p>
          </Card>

          <Card title="The design position">
              <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
                Every screen answers one question: what needs a decision right now? Numbers are shown
              with the context that makes them usable — days of cover rather than kilograms, a reason
              on every hold, a named owner on every handoff. Nothing is displayed because it was easy
              to compute.
            </p>
          </Card>

          <Card title="Built by">
            <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
              Designed and built as a portfolio piece. Front end only: React, Next.js, static export.
              <br />
              <Link href="/" className="card-link" style={{ display: "inline-block", marginTop: 8 }}>
                ← Back to the overview
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
