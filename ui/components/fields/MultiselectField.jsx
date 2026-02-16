import React from 'react';

export default function MultiselectField({ field, value, onChange }) {
  const selected = Array.isArray(value) ? value : [];
  const options = field.options || [];

  const handleToggle = (opt) => {
    if (selected.includes(opt)) {
      onChange(selected.filter(s => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.label || field.name}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt}
            type="button"
            onClick={() => handleToggle(opt)}
            className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
              selected.includes(opt)
                ? 'bg-blue-500 text-white border-blue-500'
                : 'bg-white text-gray-600 border-gray-300 hover:border-blue-300'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
