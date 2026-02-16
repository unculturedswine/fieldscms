import React from 'react';

export default function SelectField({ field, value, onChange }) {
  const options = field.options || [];
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {field.label || field.name}
      </label>
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
      >
        <option value="">— Select —</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
