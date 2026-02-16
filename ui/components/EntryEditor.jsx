import React, { useState, useEffect, useRef, useCallback } from 'react';
import { api } from '../lib/api.js';
import FieldRenderer from './FieldRenderer.jsx';

export default function EntryEditor({ type, slug, schema, onSave }) {
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const saveTimerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api.getEntry(type, slug).then(entry => {
      if (cancelled) return;
      setFormData(entry.data);
      setLoading(false);
      setDirty(false);
    }).catch(() => setLoading(false));
    return () => { cancelled = true; };
  }, [type, slug]);

  const handleFieldChange = useCallback((fieldName, value) => {
    setFormData(prev => {
      const next = { ...prev, [fieldName]: value };
      return next;
    });
    setDirty(true);

    // Auto-save with debounce
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      setFormData(current => {
        if (current) {
          setSaving(true);
          onSave(current).finally(() => {
            setSaving(false);
            setDirty(false);
          });
        }
        return current;
      });
    }, 1500);
  }, [onSave]);

  const handleSave = () => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    if (!formData) return;
    setSaving(true);
    onSave(formData).finally(() => {
      setSaving(false);
      setDirty(false);
    });
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        Loading...
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        Entry not found
      </div>
    );
  }

  const title = formData.title || formData.name || slug;

  return (
    <div className="max-w-3xl mx-auto px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">{schema.name}</div>
          <h2 className="text-xl font-semibold">{title}</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">
            {saving ? 'Saving...' : dirty ? 'Unsaved changes' : 'Saved'}
          </span>
          <button
            onClick={handleSave}
            disabled={saving || !dirty}
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              dirty
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-100 text-gray-400 cursor-default'
            }`}
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
      <div className="space-y-5">
        {schema.fields
          .filter(field => field.name !== 'slug' || !field.from)
          .map(field => (
            <FieldRenderer
              key={field.name}
              field={field}
              value={formData[field.name]}
              formData={formData}
              onChange={(value) => handleFieldChange(field.name, value)}
            />
          ))}
      </div>
    </div>
  );
}
