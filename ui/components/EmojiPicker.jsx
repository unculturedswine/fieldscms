import React, { useState, useRef, useEffect } from 'react';

const EMOJI_OPTIONS = [
  '📄', '✏️', '🏷️', '📋', '⭐', '📅', '📍', '👥',
  '🎵', '🎬', '📷', '🍽️', '📚', '💬', '🔗', '🛒',
];

export default function EmojiPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-50 text-lg"
      >
        {value}
      </button>
      {open && (
        <div className="absolute bottom-full left-0 mb-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 grid grid-cols-4 gap-1 z-50 w-max">
          {EMOJI_OPTIONS.map(emoji => (
            <button
              key={emoji}
              type="button"
              onClick={() => { onChange(emoji); setOpen(false); }}
              className={`w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 text-xl ${
                value === emoji ? 'bg-blue-100' : ''
              }`}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
