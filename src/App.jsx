import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DataProvider, useData } from "./context/DataContext";
import Sidebar from "./components/Sidebar";
import TempoWidget from "./components/TempoWidget";
import PracticeHeatmap from "./components/PracticeHeatmap";
import SongBoard from "./components/SongBoard";
import ProgressCharts from "./components/ProgressCharts";
import StatCard from "./components/StatCard";
import LogSessionModal from "./components/LogSessionModal";

function Overview() {
  const { songs, sessions, stats } = useData();
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Current streak" value={stats.streak} unit={stats.streak === 1 ? "day" : "days"} accent="var(--record-bright)" />
        <StatCard label="This week" value={stats.weekMinutes} unit="min" />
        <StatCard label="Total logged" value={stats.totalHours} unit="hrs" />
        <StatCard label="Sessions" value={stats.sessionCount} unit="total" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1">
          <TempoWidget />
        </div>
        <div className="lg:col-span-2">
          <PracticeHeatmap sessions={sessions} />
        </div>
      </div>
      <ProgressCharts sessions={sessions} songs={songs} />
    </div>
  );
}

function SongsView() {
  const { songs, updateSongStatus, removeSong } = useData();
  return <SongBoard songs={songs} onStatusChange={updateSongStatus} onRemove={removeSong} />;
}

function ProgressView() {
  const { songs, sessions, stats } = useData();
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Days practiced" value={stats.practicedDays} unit="of 70" />
        <StatCard label="Current streak" value={stats.streak} unit={stats.streak === 1 ? "day" : "days"} accent="var(--record-bright)" />
        <StatCard label="Total logged" value={stats.totalHours} unit="hrs" />
        <StatCard label="Songs mastered" value={songs.filter((s) => s.status === "mastered").length} unit={`of ${songs.length}`} accent="var(--mastered)" />
      </div>
      <ProgressCharts sessions={sessions} songs={songs} />
      <PracticeHeatmap sessions={sessions} />
    </div>
  );
}

const VIEWS = {
  overview: { component: Overview, title: "Overview", subtitle: "Where your practice stands right now" },
  songs: { component: SongsView, title: "Song board", subtitle: "Drag songs across the fretboard of progress" },
  progress: { component: ProgressView, title: "Progress", subtitle: "The long view — trends, not single sessions" },
};

function Dashboard() {
  const [active, setActive] = useState("overview");
  const [modalOpen, setModalOpen] = useState(false);
  const { songs, addSession } = useData();

  const ActiveComponent = VIEWS[active].component;

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar active={active} onNavigate={setActive} onLogSession={() => setModalOpen(true)} />

      <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 lg:py-10 max-w-6xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-6">
              <h1 className="font-display text-2xl sm:text-3xl" style={{ color: "var(--text-primary)" }}>
                {VIEWS[active].title}
              </h1>
              <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                {VIEWS[active].subtitle}
              </p>
            </div>
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      <LogSessionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={addSession}
        songs={songs}
      />
    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <Dashboard />
    </DataProvider>
  );
}
