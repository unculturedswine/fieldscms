import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableEntry({ entry, isActive, onSelect, onDelete, onDuplicate }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: entry.slug,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const title = entry.data.title || entry.data.name || entry.slug;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center border-b border-gray-100 ${
        isActive ? 'bg-blue-50 border-l-2 border-l-blue-500' : 'hover:bg-gray-50'
      }`}
    >
      <button
        {...attributes}
        {...listeners}
        className="px-2 py-3 text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing"
        title="Drag to reorder"
      >
        ⠿
      </button>
      <button
        onClick={() => onSelect(entry.slug)}
        className="flex-1 text-left py-3 pr-2 min-w-0"
      >
        <div className="text-sm font-medium truncate">{title}</div>
        <div className="text-xs text-gray-400 mt-0.5">
          {new Date(entry.modified).toLocaleDateString()}
        </div>
      </button>
      <div className="hidden group-hover:flex items-center gap-1 pr-2">
        <button
          onClick={(e) => { e.stopPropagation(); onDuplicate(entry.slug); }}
          className="p-1 text-gray-400 hover:text-blue-500 text-xs"
          title="Duplicate"
        >
          ⧉
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(entry.slug); }}
          className="p-1 text-gray-400 hover:text-red-500 text-xs"
          title="Delete"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default function EntryList({ schema, entries, activeSlug, onSelect, onCreate, onDelete, onDuplicate, onReorder }) {
  const [confirmDelete, setConfirmDelete] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = entries.findIndex(e => e.slug === active.id);
    const newIndex = entries.findIndex(e => e.slug === over.id);
    const newOrder = arrayMove(entries, oldIndex, newIndex);
    onReorder(newOrder.map(e => e.slug));
  };

  const handleDelete = (slug) => {
    if (confirmDelete === slug) {
      onDelete(slug);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(slug);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  return (
    <div className="w-72 border-r border-gray-200 bg-gray-50 flex flex-col shrink-0 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <h2 className="font-semibold text-sm">{schema?.name || 'Entries'}</h2>
        <button
          onClick={onCreate}
          className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors"
        >
          + New
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {entries.length === 0 ? (
          <div className="text-center text-gray-400 text-sm py-8 px-4">
            No entries yet. Click "+ New" to create one.
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={entries.map(e => e.slug)} strategy={verticalListSortingStrategy}>
              {entries.map(entry => (
                <SortableEntry
                  key={entry.slug}
                  entry={entry}
                  isActive={activeSlug === entry.slug}
                  onSelect={onSelect}
                  onDelete={handleDelete}
                  onDuplicate={onDuplicate}
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
}
