import React, { useEffect, useRef, useState } from 'react';

interface FloatingNotepadProps {
  open: boolean;
  onClose: () => void;
}

export const FloatingNotepad: React.FC<FloatingNotepadProps> = ({ open, onClose }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');
  const [pos, setPos] = useState<{ left: number; top: number }>(() => {
    const margin = 22;
    const w = 300;
    const h = 220;
    return {
      left: Math.max(margin, window.innerWidth - w - margin),
      top: Math.max(margin, window.innerHeight - h - margin),
    };
  });

  const dragRef = useRef<{ dragging: boolean; offsetX: number; offsetY: number }>({
    dragging: false,
    offsetX: 0,
    offsetY: 0,
  });

  useEffect(() => {
    const handleResize = () => {
      const box = boxRef.current;
      const w = box?.offsetWidth || 300;
      setPos((prev) => ({
        left: Math.max(-w + 60, Math.min(prev.left, window.innerWidth - 60)),
        top: Math.max(0, Math.min(prev.top, window.innerHeight - 40)),
      }));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!open) return null;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    dragRef.current = {
      dragging: true,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    const box = boxRef.current;
    const w = box?.offsetWidth || 300;
    const newLeft = Math.max(
      -w + 60,
      Math.min(e.clientX - dragRef.current.offsetX, window.innerWidth - 60)
    );
    const newTop = Math.max(
      0,
      Math.min(e.clientY - dragRef.current.offsetY, window.innerHeight - 40)
    );
    setPos({ left: newLeft, top: newTop });
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.dragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      ref={boxRef}
      className="notepad"
      style={{ left: `${pos.left}px`, top: `${pos.top}px` }}
    >
      <div
        className="notepad-head"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <span>
          Notepad / Ghi chú
          <span className="hint">kéo để di chuyển · drag to move</span>
        </span>
        <button type="button" aria-label="Close" onClick={onClose}>
          &times;
        </button>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ghi chú của bạn trong khi làm bài... / Jot down your notes here..."
      />
    </div>
  );
};
