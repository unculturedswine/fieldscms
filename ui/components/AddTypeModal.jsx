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

export default function AddTypeModal({ existingSlugs, onClose, onTypesAdded }) {
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [customName, setCustomName] = useState('');
  const [customIcon, setCustomIcon] = useState('📋');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAdd = async () => {
    const types = [];
    if (selectedPreset) types.push(selectedPreset);
    if (customName.trim()) types.push({ name: customName.trim(), icon: customIcon });

    if (types.length === 0) {
      setError('Select a preset or enter a custom type name.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await api.setupSchemas(types);
      onTypesAdded();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add content type');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Add Content Type</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
        </div>

        <div className="px-6 py-4 space-y-5">
          <div>
            <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-3">Presets</h3>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map(preset => {
                const exists = existingSlugs.includes(preset.key);
                return (
                  <button
                    key={preset.key}
                    type="button"
                    disabled={exists}
                    onClick={() => setSelectedPreset(selectedPreset === preset.key ? null : preset.key)}
                    className={`text-left p-2.5 rounded-lg border-2 text-sm transition-colors ${
                      exists
                        ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
                        : selectedPreset === preset.key
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="mr-1.5">{preset.icon}</span>
                    <span className="font-medium">{preset.name}</span>
                    {exists && <span className="text-xs ml-1">(added)</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-3">Custom Type</h3>
            <div className="flex gap-2 items-center">
              <EmojiPicker value={customIcon} onChange={setCustomIcon} />
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Recipes"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
              {error}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={loading || (!selectedPreset && !customName.trim())}
            className={`px-4 py-2 text-sm font-medium text-white rounded-md transition-colors ${
              loading || (!selectedPreset && !customName.trim())
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-gray-900 hover:bg-gray-800'
            }`}
          >
            {loading ? 'Adding...' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
