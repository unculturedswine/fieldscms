import React, { useState } from 'react';
import FieldRenderer from '../FieldRenderer.jsx';

export default function GroupField({ field, value, onChange }) {
  const [collapsed, setCollapsed] = useState(false);
  const groupData = value || {};

  const handleFieldChange = (fieldName, fieldValue) => {
    onChange({ ...groupData, [fieldName]: fieldValue });
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <span className="text-sm font-medium text-gray-700">
          {field.label || field.name}
        </span>
        <span className="text-gray-400 text-xs">
          {collapsed ? '▸' : '▾'}
        </span>
      </button>
      {!collapsed && (
        <div className="p-4 space-y-4">
          {(field.fields || []).map(subField => (
            <FieldRenderer
              key={subField.name}
              field={subField}
              value={groupData[subField.name]}
              formData={groupData}
              onChange={(val) => handleFieldChange(subField.name, val)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
