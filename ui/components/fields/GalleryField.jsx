import React, { useState } from 'react';
import MediaLibrary from '../MediaLibrary.jsx';

export default function GalleryField({ field, value, onChange }) {
  const [showMedia, setShowMedia] = useState(false);
  const images = Array.isArray(value) ? value : [];

  const handleSelect = (url) => {
    onChange([...images, url]);
    setShowMedia(false);
  };

  const handleRemove = (index) => {
    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.label || field.name}
        {images.length > 0 && (
          <span className="text-gray-400 font-normal ml-1">({images.length})</span>
        )}
      </label>
      <div className="grid grid-cols-4 gap-2 mb-2">
        {images.map((url, i) => (
          <div key={`${url}-${i}`} className="relative group aspect-square bg-gray-100 rounded border border-gray-200 overflow-hidden">
            <img src={url} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
            <button
              onClick={() => handleRemove(i)}
              className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setShowMedia(true)}
        className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors"
      >
        + Add Image
      </button>
      {showMedia && (
        <MediaLibrary
          onSelect={handleSelect}
          onClose={() => setShowMedia(false)}
        />
      )}
    </div>
  );
}
