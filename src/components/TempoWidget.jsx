import { useEffect, useRef, useState, useCallback } from "react";

const MIN_BPM = 40;
const MAX_BPM = 220;

// Maps bpm to a needle angle across a ~140deg arc
function bpmToAngle(bpm) {
  const t = (bpm - MIN_BPM) / (MAX_BPM - MIN_BPM);
  return -70 + t * 140;
}

export default function TempoWidget() {
  const [bpm, setBpm] = useState(112);
  const [running, setRunning] = useState(false);
  const [swing, setSwing] = useState(false); // alternates needle L/R while running
  const [, setTapTimes] = useState([]);
  const intervalRef = useRef(null);
  const audioCtxRef = useRef(null);

  const playClick = useCallback((accent) => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = accent ? 1400 : 1000;
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // Audio unavailable — the visual pulse still works
    }
  }, []);

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    let beat = 0;
    const ms = 60000 / bpm;
    intervalRef.current = setInterval(() => {
      setSwing((s) => !s);
      playClick(beat % 4 === 0);
      beat += 1;
    }, ms);
    return () => clearInterval(intervalRef.current);
  }, [running, bpm, playClick]);

  const handleTap = () => {
    const now = performance.now();
    setTapTimes((prev) => {
      const recent = [...prev, now].filter((t) => now - t < 2500);
      if (recent.length >= 2) {
        const diffs = recent.slice(1).map((t, i) => t - recent[i]);
        const avg = diffs.reduce((a, b) => a + b, 0) / diffs.length;
        const newBpm = Math.round(60000 / avg);
        if (newBpm >= MIN_BPM && newBpm <= MAX_BPM) setBpm(newBpm);
      }
      return recent.slice(-6);
    });
  };

  const angle = bpmToAngle(bpm) + (running && swing ? 3 : running ? -3 : 0);

  return (
    <div className="panel rounded-xl p-5 flex flex-col items-center gap-4">
      <div className="flex items-center justify-between w-full">
        <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-faint)" }}>
          Tempo
        </span>
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: running ? "var(--record-bright)" : "var(--hairline)",
            boxShadow: running ? "0 0 8px var(--record-bright)" : "none",
            transition: "box-shadow 0.2s",
          }}
        />
      </div>

      {/* Analog-style dial */}
      <div className="relative w-40 h-24" aria-hidden="true">
        <svg viewBox="0 0 160 100" className="w-full h-full overflow-visible">
          <path
            d="M 20 90 A 60 60 0 0 1 140 90"
            fill="none"
            stroke="var(--hairline)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 20 90 A 60 60 0 0 1 140 90"
            fill="none"
            stroke="var(--brass-dim)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="1 8.2"
          />
          <line
            x1="80"
            y1="90"
            x2="80"
            y2="34"
            stroke="var(--record-bright)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{
              transformOrigin: "80px 90px",
              transform: `rotate(${angle}deg)`,
              transition: running ? `transform ${(60 / bpm / 2).toFixed(3)}s ease-in-out` : "transform 0.25s ease-out",
            }}
          />
          <circle cx="80" cy="90" r="4.5" fill="var(--brass)" />
        </svg>
      </div>

      <div className="flex items-baseline gap-1.5 -mt-2">
        <span className="font-mono text-3xl font-semibold tabular-nums">{bpm}</span>
        <span className="text-xs" style={{ color: "var(--text-faint)" }}>
          bpm
        </span>
      </div>

      <input
        type="range"
        min={MIN_BPM}
        max={MAX_BPM}
        value={bpm}
        onChange={(e) => setBpm(Number(e.target.value))}
        className="w-full `accent-[var(--brass)]`"nn
        aria-label="Tempo in beats per minute"
      />

      <div className="flex gap-2 w-full">
        <button
          onClick={() => setRunning((r) => !r)}
          className="flex-1 py-2 rounded-md text-sm font-medium transition-transform active:scale-[0.97]"
          style={{
            background: running ? "var(--record)" : "var(--bg-panel-raised)",
            color: running ? "#fff" : "var(--text-primary)",
            border: `1px solid ${running ? "var(--record)" : "var(--hairline)"}`,
          }}
        >
          {running ? "Stop" : "Start"}
        </button>
        <button
          onClick={handleTap}
          className="flex-1 py-2 rounded-md text-sm font-medium transition-transform active:scale-[0.97]"
          style={{
            background: "var(--bg-panel-raised)",
            color: "var(--text-primary)",
            border: "1px solid var(--hairline)",
          }}
        >
          Tap tempo
        </button>
      </div>
    </div>
  );
}
