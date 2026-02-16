import React from 'react';

export default function ToggleField({ field, value, onChange }) {
  const isOn = value === true;
  return (
    <div className="flex items-center justify-between">
      <label className="text-sm font-medium text-gray-700">
        {field.label || field.name}
      </label>
      <button
        type="button"
        onClick={() => onChange(!isOn)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          isOn ? 'bg-blue-500' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
            isOn ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
