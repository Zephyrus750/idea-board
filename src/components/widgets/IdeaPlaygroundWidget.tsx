import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type StickyNote } from '../../types';
import '../../styles/Playground.css';

export const IdeaPlaygroundWidget: React.FC = () => {
  const [notes, setNotes] = useLocalStorage<StickyNote[]>('sticky-notes', []);
  const [dragging, setDragging] = useState<number | null>(null);

  const updateNote = (id: number, content: string) => {
    setNotes(notes.map((note) => (note.id === id ? { ...note, content } : note)));
  };

  const deleteNote = (id: number) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleDragStart = (note: StickyNote) => {
    setDragging(note.id);
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>, note: StickyNote) => {
    if (dragging === note.id && e.clientX && e.clientY) {
      const container = e.currentTarget.parentElement;
      if (container) {
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        setNotes(
          notes.map((n) =>
            n.id === note.id ? { ...n, x: Math.max(0, Math.min(95, x)), y: Math.max(0, Math.min(85, y)) } : n
          )
        );
      }
    }
  };

  return (
    <div className="playground">
      {notes.map((note) => (
        <div
          key={note.id}
          className={`sticky-note ${note.color}`}
          style={{ left: `${note.x}%`, top: `${note.y}%` }}
          draggable
          onDragStart={() => handleDragStart(note)}
          onDrag={(e) => handleDrag(e, note)}
          onDragEnd={() => setDragging(null)}
        >
          <button className="sticky-note-delete" onClick={() => deleteNote(note.id)}>
            ×
          </button>
          <textarea
            className="sticky-note-content"
            value={note.content}
            onChange={(e) => updateNote(note.id, e.target.value)}
            placeholder="Type your idea..."
          />
        </div>
      ))}
    </div>
  );
};
