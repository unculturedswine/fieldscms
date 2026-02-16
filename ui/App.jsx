import React, { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { api } from './lib/api.js';
import Sidebar from './components/Sidebar.jsx';
import EntryList from './components/EntryList.jsx';
import EntryEditor from './components/EntryEditor.jsx';
import SetupWizard from './components/SetupWizard.jsx';
import AddTypeModal from './components/AddTypeModal.jsx';

export default function App() {
  const [schemas, setSchemas] = useState([]);
  const [schemasLoaded, setSchemasLoaded] = useState(false);
  const [activeType, setActiveType] = useState(null);
  const [activeSlug, setActiveSlug] = useState(null);
  const [entries, setEntries] = useState([]);
  const [entryCounts, setEntryCounts] = useState({});
  const [showAddType, setShowAddType] = useState(false);

  const loadSchemas = useCallback(async () => {
    try {
      const data = await api.getSchemas();
      setSchemas(data);
      setSchemasLoaded(true);
      if (data.length > 0 && !activeType) {
        setActiveType(data[0].slug);
      }
    } catch (err) {
      toast.error('Failed to load schemas');
    }
  }, []);

  const loadEntries = useCallback(async (type) => {
    if (!type) return;
    try {
      const data = await api.getEntries(type);
      setEntries(data);
      setEntryCounts(prev => ({ ...prev, [type]: data.length }));
    } catch (err) {
      toast.error('Failed to load entries');
    }
  }, []);

  const loadAllCounts = useCallback(async (schemaList) => {
    const counts = {};
    for (const s of schemaList) {
      try {
        const data = await api.getEntries(s.slug);
        counts[s.slug] = data.length;
      } catch { counts[s.slug] = 0; }
    }
    setEntryCounts(counts);
  }, []);

  useEffect(() => {
    loadSchemas().then(() => {});
  }, [loadSchemas]);

  useEffect(() => {
    if (schemas.length > 0) loadAllCounts(schemas);
  }, [schemas, loadAllCounts]);

  useEffect(() => {
    if (activeType) loadEntries(activeType);
  }, [activeType, loadEntries]);

  const handleSelectType = (slug) => {
    setActiveType(slug);
    setActiveSlug(null);
  };

  const handleSelectEntry = (slug) => {
    setActiveSlug(slug);
  };

  const handleCreateEntry = async () => {
    try {
      const result = await api.createEntry(activeType, { title: 'New Entry' });
      await loadEntries(activeType);
      setEntryCounts(prev => ({ ...prev, [activeType]: (prev[activeType] || 0) + 1 }));
      setActiveSlug(result.slug);
      toast.success('Entry created');
    } catch (err) {
      toast.error('Failed to create entry');
    }
  };

  const handleDeleteEntry = async (slug) => {
    try {
      await api.deleteEntry(activeType, slug);
      if (activeSlug === slug) setActiveSlug(null);
      await loadEntries(activeType);
      setEntryCounts(prev => ({ ...prev, [activeType]: Math.max(0, (prev[activeType] || 1) - 1) }));
      toast.success('Entry deleted');
    } catch (err) {
      toast.error('Failed to delete entry');
    }
  };

  const handleDuplicateEntry = async (slug) => {
    try {
      const result = await api.duplicateEntry(activeType, slug);
      await loadEntries(activeType);
      setEntryCounts(prev => ({ ...prev, [activeType]: (prev[activeType] || 0) + 1 }));
      setActiveSlug(result.slug);
      toast.success('Entry duplicated');
    } catch (err) {
      toast.error('Failed to duplicate entry');
    }
  };

  const handleSaveEntry = async (data) => {
    try {
      const result = await api.updateEntry(activeType, activeSlug, data);
      if (result.slug !== activeSlug) {
        setActiveSlug(result.slug);
      }
      await loadEntries(activeType);
      toast.success('Entry saved');
    } catch (err) {
      toast.error('Failed to save entry');
    }
  };

  const handleReorder = async (slugs) => {
    try {
      await api.reorderEntries(activeType, slugs);
      await loadEntries(activeType);
    } catch (err) {
      toast.error('Failed to reorder');
    }
  };

  const activeSchema = schemas.find(s => s.slug === activeType);

  if (schemasLoaded && schemas.length === 0) {
    return (
      <>
        <Toaster position="bottom-right" />
        <SetupWizard onComplete={loadSchemas} />
      </>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Toaster position="bottom-right" />
      <Sidebar
        schemas={schemas}
        activeType={activeType}
        entryCounts={entryCounts}
        onSelectType={handleSelectType}
        onAddType={() => setShowAddType(true)}
      />
      <div className="flex flex-1 overflow-hidden">
        {activeType && (
          <EntryList
            schema={activeSchema}
            entries={entries}
            activeSlug={activeSlug}
            onSelect={handleSelectEntry}
            onCreate={handleCreateEntry}
            onDelete={handleDeleteEntry}
            onDuplicate={handleDuplicateEntry}
            onReorder={handleReorder}
          />
        )}
        <div className="flex-1 overflow-y-auto bg-white">
          {activeSlug && activeSchema ? (
            <EntryEditor
              key={`${activeType}-${activeSlug}`}
              type={activeType}
              slug={activeSlug}
              schema={activeSchema}
              onSave={handleSaveEntry}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              <div className="text-center">
                <div className="text-4xl mb-3">&#9998;</div>
                <p className="text-lg">
                  {activeType ? 'Select an entry to edit' : 'Select a content type'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      {showAddType && (
        <AddTypeModal
          existingSlugs={schemas.map(s => s.slug)}
          onClose={() => setShowAddType(false)}
          onTypesAdded={loadSchemas}
        />
      )}
    </div>
  );
}
