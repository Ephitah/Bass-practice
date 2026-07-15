import { useMemo, useState } from "react";

const DAY_MS = 24 * 60 * 60 * 1000;

function intensityColor(minutes) {
  if (!minutes) return "var(--bg-inset)";
  if (minutes < 20) return "#3d3320";
  if (minutes < 35) return "#6b5a2a";
  if (minutes < 50) return "#a17f30";
  return "var(--brass)";
}

export default function PracticeHeatmap({ sessions }) {
  const [hovered, setHovered] = useState(null);

  const { weeks, totalDays } = useMemo(() => {
    const byDate = {};
    sessions.forEach((s) => {
      byDate[s.date] = (byDate[s.date] || 0) + s.durationMinutes;
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days = [];
    for (let i = 69; i >= 0; i--) {
      const d = new Date(today.getTime() - i * DAY_MS);
      const key = d.toISOString().slice(0, 10);
      days.push({ date: key, minutes: byDate[key] || 0, weekday: d.getDay() });
    }
    // Pad start so first column begins on Sunday
    const lead = days[0].weekday;
    const padded = Array(lead).fill(null).concat(days);
    const weeks = [];
    for (let i = 0; i < padded.length; i += 7) {
      weeks.push(padded.slice(i, i + 7));
    }
    return { weeks, totalDays: days.length };
  }, [sessions]);

  return (
    <div className="panel rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-base" style={{ color: "var(--text-primary)" }}>
          Practice consistency
        </h3>
        <span className="text-xs font-mono" style={{ color: "var(--text-faint)" }}>
          last {totalDays} days
        </span>
      </div>

      <div className="flex `gap-[3px]` overflow-x-auto pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col `gap-[3px]`">
            {week.map((day, di) =>
              day ? (
                <div
                  key={di}
                  onMouseEnter={() => setHovered(day)}
                  onMouseLeave={() => setHovered(null)}
                  className="w-3 h-3 `rounded-[2px]` cursor-default transition-transform hover:scale-125"
                  style={{ background: intensityColor(day.minutes) }}
                />
              ) : (
                <div key={di} className="w-3 h-3" />
              )
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-3">
        <span
          className="text-xs font-mono h-4"
          style={{ color: "var(--text-muted)" }}
        >
          {hovered ? `${hovered.date} — ${hovered.minutes} min` : "\u00A0"}
        </span>
        <div className="flex items-center gap-1">
          <span className="text-xs" style={{ color: "var(--text-faint)" }}>less</span>
          {[0, 15, 25, 40, 55].map((m) => (
            <div key={m} className="w-2.5 h-2.5 `rounded-[2px]`" style={{ background: intensityColor(m) }} />
          ))}
          <span className="text-xs" style={{ color: "var(--text-faint)" }}>more</span>
        </div>
      </div>
    </div>
  );
}
