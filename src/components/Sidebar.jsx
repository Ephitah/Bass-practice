import { motion } from "framer-motion";
import { LayoutGrid, Music4, LineChart, Plus } from "lucide-react";

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "songs", label: "Song board", icon: Music4 },
  { id: "progress", label: "Progress", icon: LineChart },
];

export default function Sidebar({ active, onNavigate, onLogSession }) {
  return (
    <aside
      className="flex md:flex-col items-center md:items-stretch justify-between md:justify-start
                 gap-1 md:gap-2 px-3 md:px-4 py-3 md:py-6 w-full md:w-60 shrink-0
                 border-b md:border-b-0 md:border-r"
      style={{ borderColor: "var(--hairline-soft)", background: "var(--bg-panel)" }}
    >
      <div className="hidden md:flex items-center gap-2 px-2 mb-8">
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--record)" }} />
        <span className="font-display text-xl tracking-tight" style={{ color: "var(--text-primary)" }}>
          Low End
        </span>
      </div>

      <nav className="flex md:flex-col gap-1 flex-1 md:flex-none">
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="relative flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors"
              style={{
                color: isActive ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-md"
                  style={{ background: "var(--bg-panel-raised)", border: "1px solid var(--hairline)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <Icon size={16} className="relative z-10" strokeWidth={1.75} />
              <span className="relative z-10 hidden sm:inline">{item.label}</span>
              {isActive && (
                <span
                  className="relative z-10 ml-auto w-1.5 h-1.5 rounded-full hidden md:block"
                  style={{ background: "var(--brass)" }}
                />
              )}
            </button>
          );
        })}
      </nav>

      <button
        onClick={onLogSession}
        className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium
                   md:mt-6 transition-transform active:scale-[0.98]"
        style={{
          background: "linear-gradient(180deg, var(--brass-bright), var(--brass))",
          color: "#1c1408",
          boxShadow: "0 1px 0 rgba(255,255,255,0.4) inset, 0 4px 12px rgba(200,155,60,0.25)",
        }}
      >
        <Plus size={16} strokeWidth={2.25} />
        <span className="hidden sm:inline">Log session</span>
      </button>
    </aside>
  );
}
