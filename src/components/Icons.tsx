type P = { className?: string };

const base = {
  width: 17,
  height: 17,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function GridIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function LayersIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
      <path d="m3 17.5 9 5 9-5" />
    </svg>
  );
}

export function FileIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h4" />
    </svg>
  );
}

export function BoxIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="M21 8.5 12 3 3 8.5v7L12 21l9-5.5v-7Z" />
      <path d="M3 8.5 12 14l9-5.5" />
      <path d="M12 14v7" />
    </svg>
  );
}

export function TruckIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="M2 6h11v10H2z" />
      <path d="M13 9h4.5l3.5 3.5V16h-8" />
      <circle cx="6" cy="18.5" r="1.8" />
      <circle cx="17.5" cy="18.5" r="1.8" />
    </svg>
  );
}

export function UsersIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16.5 5.5a3 3 0 0 1 0 5.6" />
      <path d="M18 14.5a6 6 0 0 1 3.5 5.5" />
    </svg>
  );
}

export function InfoIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export function ArrowRight(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

const map: Record<string, (p: P) => React.ReactElement> = {
  grid: GridIcon,
  layers: LayersIcon,
  file: FileIcon,
  box: BoxIcon,
  truck: TruckIcon,
  users: UsersIcon,
  info: InfoIcon,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = map[name] ?? GridIcon;
  return <Cmp className={className} />;
}
