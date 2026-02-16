import React from 'react';

export default function DateField({ field, value, onChange }) {
  // Format date for input (YYYY-MM-DD)
  let displayValue = '';
  if (value) {
    const d = new Date(value);
    if (!isNaN(d.getTime())) {
      displayValue = d.toISOString().split('T')[0];
    } else if (typeof value === 'string') {
      displayValue = value;
    }
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {field.label || field.name}
      </label>
      <input
        type="date"
        value={displayValue}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
}
