import React from 'react';

export default function Sidebar({ schemas, activeType, entryCounts, onSelectType, onAddType }) {
  return (
    <div className="w-56 bg-gray-900 text-white flex flex-col shrink-0">
      <div className="px-5 py-4 border-b border-gray-800">
        <h1 className="text-lg font-semibold tracking-tight">Fields</h1>
      </div>
      <nav className="flex-1 overflow-y-auto py-3">
        <div className="px-4 mb-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
          Content
        </div>
        {schemas.map(schema => (
          <button
            key={schema.slug}
            onClick={() => onSelectType(schema.slug)}
            className={`w-full text-left px-4 py-2.5 flex items-center gap-2.5 text-sm transition-colors ${
              activeType === schema.slug
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            <span className="text-base">{schema.icon || '📋'}</span>
            <span className="flex-1">{schema.name}</span>
            {entryCounts[schema.slug] !== undefined && (
              <span className="text-xs text-gray-500 bg-gray-800 rounded-full px-2 py-0.5">
                {entryCounts[schema.slug]}
              </span>
            )}
          </button>
        ))}
        {onAddType && (
          <button
            onClick={onAddType}
            className="w-full text-left px-4 py-2.5 flex items-center gap-2.5 text-sm text-gray-500 hover:text-white hover:bg-gray-800/50 transition-colors"
          >
            <span className="text-base">+</span>
            <span>Add Content Type</span>
          </button>
        )}
      </nav>
      <div className="px-4 py-3 border-t border-gray-800 text-xs text-gray-600">
        Fields v0.1.0
      </div>
    </div>
  );
}
