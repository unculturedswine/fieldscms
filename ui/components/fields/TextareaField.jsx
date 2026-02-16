import React from 'react';

export default function TextareaField({ field, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {field.label || field.name}
        {field.required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder || ''}
        maxLength={field.max || undefined}
        rows={4}
        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
      />
      {field.max && (
        <div className="text-xs text-gray-400 mt-1 text-right">
          {(value || '').length} / {field.max}
        </div>
      )}
    </div>
  );
}
