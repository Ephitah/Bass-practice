export default function StatCard({ label, value, unit, accent }) {
  return (
    <div className="panel rounded-xl p-4 flex flex-col gap-1">
      <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-faint)" }}>
        {label}
      </span>
      <div className="flex items-baseline gap-1.5">
        <span
          className="font-mono text-2xl font-semibold tabular-nums"
          style={{ color: accent || "var(--text-primary)" }}
        >
          {value}
        </span>
        {unit && (
          <span className="text-xs" style={{ color: "var(--text-faint)" }}>
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}
