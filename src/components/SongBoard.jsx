import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useDroppable } from "@dnd-kit/core";
import { useDraggable } from "@dnd-kit/core";
import { X } from "lucide-react";

const COLUMNS = [
  { id: "learning", label: "Learning", color: "var(--learning)" },
  { id: "practicing", label: "Practicing", color: "var(--practicing)" },
  { id: "mastered", label: "Mastered", color: "var(--mastered)" },
];

function SongCard({ song, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: song.id,
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="group relative rounded-lg cursor-grab active:cursor-grabbing touch-none"
      style={{
        ...style,
        background: "var(--bg-panel-raised)",
        border: "1px solid var(--hairline)",
        padding: "0.75rem",
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-medium leading-tight" style={{ color: "var(--text-primary)" }}>
            {song.title}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            {song.artist}
          </p>
        </div>
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onRemove(song.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded"
          style={{ color: "var(--text-faint)" }}
          aria-label={`Remove ${song.title}`}
        >
          <X size={13} />
        </button>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-xs font-mono px-1.5 py-0.5 rounded" style={{ background: "var(--bg-inset)", color: "var(--text-faint)" }}>
          {song.bpm} bpm
        </span>
        <span className="text-xs font-mono px-1.5 py-0.5 rounded" style={{ background: "var(--bg-inset)", color: "var(--text-faint)" }}>
          {song.key}
        </span>
      </div>
    </div>
  );
}

function Column({ column, songs, onRemove }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className="flex-1 `min-w-[220px]`">
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className="w-2 h-2 rounded-full" style={{ background: column.color }} />
        <h4 className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
          {column.label}
        </h4>
        <span className="text-xs font-mono ml-auto" style={{ color: "var(--text-faint)" }}>
          {songs.length}
        </span>
      </div>
      <div
        ref={setNodeRef}
        className="flex flex-col gap-2 `min-h-[120px]` rounded-xl p-2 transition-colors"
        style={{
          background: isOver ? "var(--bg-panel-raised)" : "transparent",
          border: `1px dashed ${isOver ? column.color : "var(--hairline-soft)"}`,
        }}
      >
        {songs.map((song) => (
          <SongCard key={song.id} song={song} onRemove={onRemove} />
        ))}
        {songs.length === 0 && (
          <p className="text-xs text-center py-4" style={{ color: "var(--text-faint)" }}>
            Drop a song here
          </p>
        )}
      </div>
    </div>
  );
}

export default function SongBoard({ songs, onStatusChange, onRemove }) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    const newStatus = over.id;
    if (COLUMNS.some((c) => c.id === newStatus)) {
      onStatusChange(active.id, newStatus);
    }
  };

  return (
    <div className="panel rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-base" style={{ color: "var(--text-primary)" }}>
          Song board
        </h3>
        <span className="text-xs" style={{ color: "var(--text-faint)" }}>
          drag to update status
        </span>
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="flex flex-col sm:flex-row gap-4">
          {COLUMNS.map((col) => (
            <Column
              key={col.id}
              column={col}
              songs={songs.filter((s) => s.status === col.id)}
              onRemove={onRemove}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
}
