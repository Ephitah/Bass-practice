import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-md px-3 py-2 text-xs font-mono"
      style={{ background: "var(--bg-inset)", border: "1px solid var(--hairline)", color: "var(--text-primary)" }}
    >
      <p style={{ color: "var(--text-faint)" }}>{label}</p>
      <p>{payload[0].value} min</p>
    </div>
  );
}

export default function ProgressCharts({ sessions, songs }) {
  const weeklyData = useMemo(() => {
    const weeks = {};
    sessions.forEach((s) => {
      const d = new Date(s.date);
      const weekStart = new Date(d);
      weekStart.setDate(d.getDate() - d.getDay());
      const key = weekStart.toISOString().slice(0, 10);
      weeks[key] = (weeks[key] || 0) + s.durationMinutes;
    });
    return Object.entries(weeks)
      .sort(([a], [b]) => (a > b ? 1 : -1))
      .slice(-8)
      .map(([week, minutes]) => ({
        week: new Date(week).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        minutes,
      }));
  }, [sessions]);

  const statusData = useMemo(() => {
    const counts = { learning: 0, practicing: 0, mastered: 0 };
    songs.forEach((s) => {
      counts[s.status] = (counts[s.status] || 0) + 1;
    });
    return [
      { name: "Learning", value: counts.learning, color: "var(--learning)" },
      { name: "Practicing", value: counts.practicing, color: "var(--practicing)" },
      { name: "Mastered", value: counts.mastered, color: "var(--mastered)" },
    ].filter((d) => d.value > 0);
  }, [songs]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <div className="panel rounded-xl p-5 lg:col-span-3">
        <h3 className="font-display text-base mb-4" style={{ color: "var(--text-primary)" }}>
          Weekly practice time
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={weeklyData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="2 6" stroke="var(--hairline-soft)" vertical={false} />
            <XAxis
              dataKey="week"
              tick={{ fill: "var(--text-faint)", fontSize: 11, fontFamily: "IBM Plex Mono" }}
              axisLine={{ stroke: "var(--hairline)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--text-faint)", fontSize: 11, fontFamily: "IBM Plex Mono" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--bg-panel-raised)" }} />
            <Bar dataKey="minutes" fill="var(--brass)" radius={[4, 4, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="panel rounded-xl p-5 lg:col-span-2">
        <h3 className="font-display text-base mb-4" style={{ color: "var(--text-primary)" }}>
          Repertoire status
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
              stroke="none"
            >
              {statusData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <div
                    className="rounded-md px-3 py-2 text-xs font-mono"
                    style={{ background: "var(--bg-inset)", border: "1px solid var(--hairline)", color: "var(--text-primary)" }}
                  >
                    {payload[0].name}: {payload[0].value}
                  </div>
                ) : null
              }
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-4 mt-1">
          {statusData.map((d) => (
            <div key={d.name} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>{d.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
