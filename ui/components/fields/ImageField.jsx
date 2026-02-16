import React, { useState } from 'react';
import MediaLibrary from '../MediaLibrary.jsx';

export default function ImageField({ field, value, onChange }) {
  const [showMedia, setShowMedia] = useState(false);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {field.label || field.name}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/media/image.jpg"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="button"
          onClick={() => setShowMedia(true)}
          className="px-3 py-2 text-sm bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 transition-colors whitespace-nowrap"
        >
          Browse
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="px-2 py-2 text-sm text-gray-400 hover:text-red-500"
          >
            ✕
          </button>
        )}
      </div>
      {value && (
        <div className="mt-2">
          <img
            src={value}
            alt=""
            className="max-h-32 rounded border border-gray-200"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
      )}
      {showMedia && (
        <MediaLibrary
          onSelect={(url) => { onChange(url); setShowMedia(false); }}
          onClose={() => setShowMedia(false)}
        />
      )}
    </div>
  );
}
