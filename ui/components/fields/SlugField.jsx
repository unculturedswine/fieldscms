import React from 'react';

function generateSlug(str) {
  return str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, '-and-')
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function SlugField({ field, value, formData, onChange }) {
  const sourceField = field.from;
  const sourceValue = sourceField && formData ? formData[sourceField] : '';

  const handleRegenerate = () => {
    if (sourceValue) {
      onChange(generateSlug(sourceValue));
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {field.label || 'Slug'}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(generateSlug(e.target.value))}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {sourceField && (
          <button
            type="button"
            onClick={handleRegenerate}
            className="px-2 py-2 text-gray-400 hover:text-blue-500 text-sm"
            title={`Generate from ${sourceField}`}
          >
            ↻
          </button>
        )}
      </div>
    </div>
  );
}
