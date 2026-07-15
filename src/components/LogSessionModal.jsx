import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const FOCUS_AREAS = ["Technique", "Repertoire", "Improvisation", "Sight-reading", "Groove & timing"];

export default function LogSessionModal({ open, onClose, onSubmit, songs }) {
  const [duration, setDuration] = useState(30);
  const [focus, setFocus] = useState(FOCUS_AREAS[0]);
  const [songId, setSongId] = useState(songs[0]?.id || "");
  const [tempo, setTempo] = useState(100);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      date: new Date().toISOString().slice(0, 10),
      durationMinutes: Number(duration),
      focus,
      songId: songId || null,
      tempo: Number(tempo),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ background: "rgba(10,8,6,0.7)" }}
            onClick={onClose}
          />
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            className="relative w-full max-w-sm rounded-xl p-5 panel"
            style={{ background: "var(--bg-panel-raised)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg" style={{ color: "var(--text-primary)" }}>
                Log a session
              </h3>
              <button type="button" onClick={onClose} className="cursor-pointer" style={{ color: "var(--text-faint)" }} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Duration (minutes)</span>
                <input
                  type="number"
                  min={5}
                  max={300}
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="rounded-md px-3 py-2 text-sm font-mono"
                  style={{ background: "var(--bg-inset)", border: "1px solid var(--hairline)", color: "var(--text-primary)" }}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Focus area</span>
                <select
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  className="rounded-md px-3 py-2 text-sm"
                  style={{ background: "var(--bg-inset)", border: "1px solid var(--hairline)", color: "var(--text-primary)" }}
                >
                  {FOCUS_AREAS.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Song</span>
                <select
                  value={songId}
                  onChange={(e) => setSongId(e.target.value)}
                  className="rounded-md px-3 py-2 text-sm"
                  style={{ background: "var(--bg-inset)", border: "1px solid var(--hairline)", color: "var(--text-primary)" }}
                >
                  <option value="">General practice</option>
                  {songs.map((s) => (
                    <option key={s.id} value={s.id}>{s.title}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Tempo (bpm)</span>
                <input
                  type="number"
                  min={40}
                  max={240}
                  value={tempo}
                  onChange={(e) => setTempo(e.target.value)}
                  className="rounded-md px-3 py-2 text-sm font-mono"
                  style={{ background: "var(--bg-inset)", border: "1px solid var(--hairline)", color: "var(--text-primary)" }}
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full mt-5 py-2.5 rounded-md text-sm font-medium transition-transform active:scale-[0.98]"
              style={{
                background: "linear-gradient(180deg, var(--brass-bright), var(--brass))",
                color: "#1c1408",
              }}
            >
              Save session
            </button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
