/**
 * Demo data for the Kiln OS prototype.
 *
 * Every name, number and document in this file is invented. It exists so the
 * screens have something believable to render — nothing here comes from a real
 * business, and none of it should be read as a real business.
 *
 * Counts shown in the UI are derived from these arrays, never typed by hand,
 * so a screen can never contradict another screen.
 */

export const brand = {
  product: "Kiln",
  productLine: "Kiln OS",
  tagline: "The operating system for a paint factory.",
  tenant: "Northline Paints",
  tenantMeta: "Demo company · 1 plant · 46 people",
  prototypeNote:
    "Prototype — a front-end concept built to show how the system works. Not a real deployment, no live data, nothing here is connected to a factory.",
};

export const nav = [
  { href: "/", label: "Overview", icon: "grid" },
  { href: "/production", label: "Production", icon: "layers" },
  { href: "/sales", label: "Sales & quotes", icon: "file" },
  { href: "/stock", label: "Stores", icon: "box" },
  { href: "/delivery", label: "Dispatch", icon: "truck" },
  { href: "/people", label: "People", icon: "users" },
  { href: "/about", label: "About this prototype", icon: "info" },
];

export type Tone = "neutral" | "good" | "warn" | "bad" | "info";

/* ── Production ─────────────────────────────────────────── */

export type RunStatus = "Running" | "Held" | "Complete";

export interface Run {
  id: string;
  product: string;
  batch: string;
  process: string;
  line: string;
  qty: string;
  status: RunStatus;
  tone: Tone;
  progress: number;
  operator: string;
  note: string;
}

export const runs: Run[] = [
  {
    id: "RUN-2418",
    product: "Northline Emulsion · Matt White",
    batch: "B-88214",
    process: "Dispersion",
    line: "Line 1",
    qty: "4,800 L",
    status: "Running",
    tone: "info",
    progress: 68,
    operator: "Sani B.",
    note: "Dispersion complete. Let-down in 40 minutes, then tinting.",
  },
  {
    id: "RUN-2419",
    product: "Kilnshield Primer · Grey",
    batch: "B-88215",
    process: "Bead mill",
    line: "Line 2",
    qty: "2,200 L",
    status: "Running",
    tone: "info",
    progress: 41,
    operator: "Femi A.",
    note: "Second pass. Viscosity on target.",
  },
  {
    id: "RUN-2420",
    product: "Terrazzo Texture · Sand",
    batch: "B-88216",
    process: "Dispersion",
    line: "Line 4",
    qty: "1,500 kg",
    status: "Held",
    tone: "warn",
    progress: 12,
    operator: "Unassigned",
    note: "Held: waiting on 200 kg of silica from stores.",
  },
  {
    id: "RUN-2417",
    product: "Northline Satinwood · Magnolia",
    batch: "B-88213",
    process: "Filling",
    line: "Line 3",
    qty: "960 L",
    status: "Running",
    tone: "info",
    progress: 84,
    operator: "Ngozi I.",
    note: "Filling into 5 L pails. 320 done.",
  },
  {
    id: "RUN-2416",
    product: "Heatguard · matt black",
    batch: "B-88212",
    process: "Bead mill",
    line: "Line 2",
    qty: "1,100 L",
    status: "Complete",
    tone: "good",
    progress: 100,
    operator: "Femi A.",
    note: "Passed QC at 09:40. Moved to stores.",
  },
  {
    id: "RUN-2415",
    product: "Northline Emulsion · Evergreen",
    batch: "B-88211",
    process: "Filling",
    line: "Line 3",
    qty: "1,800 L",
    status: "Complete",
    tone: "good",
    progress: 100,
    operator: "Ngozi I.",
    note: "Passed QC at 08:55. Moved to stores.",
  },
];

/* ── Sales ──────────────────────────────────────────────── */

export interface Quote {
  id: string;
  customer: string;
  items: number;
  value: string;
  valueNum: number;
  status: "Draft" | "Sent" | "Awaiting approval" | "Accepted";
  tone: Tone;
  age: string;
  owner: string;
}

export const quotes: Quote[] = [
  {
    id: "Q-1042",
    customer: "Adebayo & Sons Hardware",
    items: 6,
    value: "₦1,840,000",
    valueNum: 1_840_000,
    status: "Sent",
    tone: "info",
    age: "2 days",
    owner: "Bukola S.",
  },
  {
    id: "Q-1043",
    customer: "Lumen Interiors",
    items: 11,
    value: "₦3,260,000",
    valueNum: 3_260_000,
    status: "Awaiting approval",
    tone: "warn",
    age: "1 day",
    owner: "Bukola S.",
  },
  {
    id: "Q-1044",
    customer: "Ikeja Builders Merch",
    items: 3,
    value: "₦720,000",
    valueNum: 720_000,
    status: "Accepted",
    tone: "good",
    age: "5 days",
    owner: "Danjuma K.",
  },
  {
    id: "Q-1045",
    customer: "Brightco Contracts",
    items: 8,
    value: "₦2,150,000",
    valueNum: 2_150_000,
    status: "Draft",
    tone: "neutral",
    age: "today",
    owner: "Danjuma K.",
  },
  {
    id: "Q-1046",
    customer: "Oscillo Properties",
    items: 4,
    value: "₦980,000",
    valueNum: 980_000,
    status: "Sent",
    tone: "info",
    age: "3 days",
    owner: "Bukola S.",
  },
];

export const quoteLines = [
  { product: "Northline Emulsion · Matt White", pack: "20 L", qty: 40, rate: "₦14,500", total: "₦580,000" },
  { product: "Northline Emulsion · Matt White", pack: "5 L", qty: 60, rate: "₦3,900", total: "₦234,000" },
  { product: "Northline Satinwood · Magnolia", pack: "5 L", qty: 24, rate: "₦6,200", total: "₦148,800" },
  { product: "Kilnshield Primer · Grey", pack: "20 L", qty: 12, rate: "₦12,800", total: "₦153,600" },
  { product: "Terrazzo Texture · Sand", pack: "25 kg", qty: 18, rate: "₦9,400", total: "₦169,200" },
  { product: "Heatguard · matt black", pack: "5 L", qty: 30, rate: "₦7,400", total: "₦222,000" },
];

/* ── Stores ─────────────────────────────────────────────── */

export type StockStatus = "OK" | "Low" | "Critical";

export const stock = [
  { code: "RM-0104", name: "Titanium dioxide", group: "Raw material", onHand: "1,240 kg", reorder: "800 kg", cover: "18 days", status: "OK" as StockStatus, tone: "good" as Tone },
  { code: "RM-0117", name: "Silica 325 mesh", group: "Raw material", onHand: "140 kg", reorder: "300 kg", cover: "2 days", status: "Critical" as StockStatus, tone: "bad" as Tone },
  { code: "RM-0203", name: "Acrylic resin", group: "Raw material", onHand: "2,100 L", reorder: "1,200 L", cover: "24 days", status: "OK" as StockStatus, tone: "good" as Tone },
  { code: "RM-0221", name: "Coalescent", group: "Raw material", onHand: "310 L", reorder: "400 L", cover: "6 days", status: "Low" as StockStatus, tone: "warn" as Tone },
  { code: "PK-0040", name: "5 L pail, unlined", group: "Packaging", onHand: "1,800 pcs", reorder: "2,000 pcs", cover: "9 days", status: "Low" as StockStatus, tone: "warn" as Tone },
  { code: "PK-0042", name: "20 L pail, lined", group: "Packaging", onHand: "640 pcs", reorder: "500 pcs", cover: "14 days", status: "OK" as StockStatus, tone: "good" as Tone },
  { code: "FG-1001", name: "Northline Emulsion · Matt White", group: "Finished goods", onHand: "3,240 L", reorder: "1,500 L", cover: "21 days", status: "OK" as StockStatus, tone: "good" as Tone },
  { code: "FG-1008", name: "Heatguard · matt black", group: "Finished goods", onHand: "480 L", reorder: "600 L", cover: "5 days", status: "Critical" as StockStatus, tone: "bad" as Tone },
];

/* ── Dispatch ───────────────────────────────────────────── */

export interface Load {
  id: string;
  customer: string;
  route: string;
  driver: string;
  truck: string;
  stops: number;
  status: "Loading" | "On the road" | "Delivered" | "Awaiting driver";
  tone: Tone;
  eta: string;
}

export const loads: Load[] = [
  {
    id: "DO-5521",
    customer: "Adebayo & Sons Hardware",
    route: "Ikeja → Magodo",
    driver: "Tunde A.",
    truck: "Truck 2 · Hilux",
    stops: 2,
    status: "On the road",
    tone: "info",
    eta: "14:20",
  },
  {
    id: "DO-5522",
    customer: "Lumen Interiors",
    route: "Ikeja → Lekki Phase 1",
    driver: "Blessing O.",
    truck: "Truck 4 · 3-ton",
    stops: 1,
    status: "Delivered",
    tone: "good",
    eta: "11:05",
  },
  {
    id: "DO-5523",
    customer: "Brightco Contracts",
    route: "Ikeja → Alaba",
    driver: "Chidi E.",
    truck: "Truck 1 · 5-ton",
    stops: 3,
    status: "Loading",
    tone: "neutral",
    eta: "16:40",
  },
  {
    id: "DO-5524",
    customer: "Oscillo Properties",
    route: "Ikeja → Anthony",
    driver: "Unassigned",
    truck: "Truck 3 · Hilux",
    stops: 1,
    status: "Awaiting driver",
    tone: "warn",
    eta: "—",
  },
  {
    id: "DO-5525",
    customer: "Ikeja Builders Merch",
    route: "Ikeja → Marylebone",
    driver: "Tunde A.",
    truck: "Truck 2 · Hilux",
    stops: 1,
    status: "Delivered",
    tone: "good",
    eta: "10:12",
  },
  {
    id: "DO-5526",
    customer: "Lumen Interiors",
    route: "Ikeja → Victoria Island",
    driver: "Blessing O.",
    truck: "Truck 4 · 3-ton",
    stops: 2,
    status: "On the road",
    tone: "info",
    eta: "15:35",
  },
  {
    id: "DO-5527",
    customer: "Adebayo & Sons Hardware",
    route: "Ikeja → Surulere",
    driver: "Chidi E.",
    truck: "Truck 1 · 5-ton",
    stops: 1,
    status: "Loading",
    tone: "neutral",
    eta: "17:10",
  },
  {
    id: "DO-5528",
    customer: "Oscillo Properties",
    route: "Ikeja → Anthony",
    driver: "Tunde A.",
    truck: "Truck 2 · Hilux",
    stops: 1,
    status: "On the road",
    tone: "info",
    eta: "13:50",
  },
  {
    id: "DO-5529",
    customer: "Brightco Contracts",
    route: "Ikeja → Alaba",
    driver: "Blessing O.",
    truck: "Truck 4 · 3-ton",
    stops: 2,
    status: "Delivered",
    tone: "good",
    eta: "09:48",
  },
];

/* ── People ─────────────────────────────────────────────── */

export const departments = [
  { name: "Production", people: 14, open: 2, lead: "Femi A.", note: "Two lines running, one held on raw material." },
  { name: "Stores", people: 5, open: 1, lead: "Ngozi I.", note: "Cycle count on packaging this afternoon." },
  { name: "Sales", people: 6, open: 4, lead: "Bukola S.", note: "Four quotes awaiting customer response." },
  { name: "Logistics", people: 8, open: 1, lead: "Chidi E.", note: "One load needs a driver before 15:00." },
  { name: "Finance", people: 4, open: 0, lead: "Danjuma K.", note: "Two invoices over 30 days." },
  { name: "People", people: 3, open: 2, lead: "Amara N.", note: "Onboarding two machine operators." },
];

export const activity = [
  { time: "10:42", text: "RUN-2416 passed QC and moved to stores", who: "Femi A." },
  { time: "10:18", text: "Q-1044 accepted by Ikeja Builders Merch", who: "Danjuma K." },
  { time: "09:55", text: "DO-5522 delivered and signed for", who: "Blessing O." },
  { time: "09:40", text: "Silica 325 mesh dropped below reorder point", who: "Stores" },
  { time: "09:12", text: "RUN-2420 held pending raw material", who: "Production" },
  { time: "08:30", text: "Shift started — 14 operators clocked in", who: "People" },
];

export const footerNote =
  "Kiln OS prototype — a design concept. Northline Paints, its people, orders and figures are fictional.";

/* ── Derived counts ───────────────────────────────────────
   Screens read these instead of restating numbers by hand, so a KPI can
   never disagree with the table underneath it. */

export const counts = {
  runsToday: runs.length,
  runsOpen: runs.filter((r) => r.status !== "Complete").length,
  runsHeld: runs.filter((r) => r.status === "Held").length,
  runsComplete: runs.filter((r) => r.status === "Complete").length,

  quotesOpen: quotes.filter((q) => q.status !== "Accepted").length,
  quotesOpenValue: quotes
    .filter((q) => q.status !== "Accepted")
    .reduce((n, q) => n + q.valueNum, 0),

  stockLines: stock.length,
  stockLow: stock.filter((s) => s.status !== "OK").length,

  loadsToday: loads.length,
  loadsDelivered: loads.filter((l) => l.status === "Delivered").length,
  loadsEnRoute: loads.filter((l) => l.status === "On the road" || l.status === "Loading").length,
  loadsAwaiting: loads.filter((l) => l.status === "Awaiting driver").length,

  headcount: departments.reduce((n, d) => n + d.people, 0),
  openItems: departments.reduce((n, d) => n + d.open, 0),
};

export function naira(n: number): string {
  if (n >= 1_000_000) return `₦${(n / 1_000_000).toFixed(1)}m`;
  if (n >= 1_000) return `₦${Math.round(n / 1_000)}k`;
  return `₦${n}`;
}
