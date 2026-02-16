import React, { useState } from 'react';
import { api } from '../lib/api.js';
import EmojiPicker from './EmojiPicker.jsx';

const PRESETS = [
  { key: 'pages', name: 'Pages', icon: '📄', description: 'Static pages like About, Contact, Home' },
  { key: 'posts', name: 'Posts', icon: '✏️', description: 'Blog posts, articles, and news' },
  { key: 'products', name: 'Products', icon: '🏷️', description: 'Product listings with price and stock' },
  { key: 'legal', name: 'Legal', icon: '📋', description: 'Privacy policy, terms, and legal docs' },
  { key: 'testimonials', name: 'Testimonials', icon: '⭐', description: 'Customer quotes and reviews' },
  { key: 'events', name: 'Events', icon: '📅', description: 'Upcoming events with dates and locations' },
  { key: 'locations', name: 'Locations', icon: '📍', description: 'Physical locations with address and hours' },
  { key: 'team', name: 'Team Members', icon: '👥', description: 'Staff bios, roles, and contact info' },
];

export default function SetupWizard({ onComplete }) {
  const [selected, setSelected] = useState(new Set(['pages', 'posts']));
  const [customTypes, setCustomTypes] = useState([{ name: '', icon: '📋' }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const togglePreset = (key) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const updateCustomType = (index, field, value) => {
    setCustomTypes(prev => prev.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    ));
  };

  const addCustomRow = () => {
    setCustomTypes(prev => [...prev, { name: '', icon: '📋' }]);
  };

  const removeCustomRow = (index) => {
    setCustomTypes(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    const customs = customTypes.filter(t => t.name.trim());
    const types = [
      ...selected,
      ...customs.map(t => ({ name: t.name.trim(), icon: t.icon })),
    ];

    if (types.length === 0) {
      setError('Select at least one content type or add a custom one.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await api.setupSchemas(types);
      onComplete();
    } catch (err) {
      setError(err.message || 'Setup failed');
      setLoading(false);
    }
  };

  const hasSelection = selected.size > 0 || customTypes.some(t => t.name.trim());

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Configure Content Types</h1>
          <p className="text-gray-500">Choose which content types to include in your project.</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-4">Presets</h2>
          <div className="grid grid-cols-2 gap-3">
            {PRESETS.map(preset => (
              <button
                key={preset.key}
                type="button"
                onClick={() => togglePreset(preset.key)}
                className={`text-left p-3 rounded-lg border-2 transition-colors ${
                  selected.has(preset.key)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span>{preset.icon}</span>
                  <span className="font-medium text-gray-900 text-sm">{preset.name}</span>
                </div>
                <p className="text-xs text-gray-500">{preset.description}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-4">Custom Types</h2>
          <div className="space-y-2">
            {customTypes.map((item, i) => (
              <div key={i} className="flex gap-2 items-center">
                <EmojiPicker
                  value={item.icon}
                  onChange={(emoji) => updateCustomType(i, 'icon', emoji)}
                />
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateCustomType(i, 'name', e.target.value)}
                  placeholder="e.g. Recipes"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {customTypes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeCustomRow(i)}
                    className="px-3 py-2 text-gray-400 hover:text-red-500 transition-colors text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addCustomRow}
            className="mt-3 text-sm text-blue-600 hover:text-blue-700"
          >
            + Add another
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading || !hasSelection}
          className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-colors ${
            loading || !hasSelection
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gray-900 hover:bg-gray-800'
          }`}
        >
          {loading ? 'Creating...' : 'Create Project'}
        </button>
      </div>
    </div>
  );
}
