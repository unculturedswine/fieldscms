import React from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import FieldRenderer from '../FieldRenderer.jsx';

function SortableItem({ id, index, fields, itemData, onItemChange, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} className="border border-gray-200 rounded-lg mb-3 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border-b border-gray-200">
        <button
          {...attributes}
          {...listeners}
          className="text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing mr-2"
        >
          ⠿
        </button>
        <span className="text-xs text-gray-400 flex-1">Item {index + 1}</span>
        <button
          onClick={() => onRemove(index)}
          className="text-gray-400 hover:text-red-500 text-xs"
        >
          ✕ Remove
        </button>
      </div>
      <div className="p-4 space-y-4">
        {fields.map(subField => (
          <FieldRenderer
            key={subField.name}
            field={subField}
            value={itemData[subField.name]}
            formData={itemData}
            onChange={(val) => onItemChange(index, subField.name, val)}
          />
        ))}
      </div>
    </div>
  );
}

export default function RepeaterField({ field, value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const subFields = field.fields || [];

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  // Generate stable IDs for items
  const itemIds = items.map((_, i) => `repeater-${field.name}-${i}`);

  const handleAdd = () => {
    const newItem = {};
    subFields.forEach(f => { newItem[f.name] = f.default ?? null; });
    onChange([...items, newItem]);
  };

  const handleRemove = (index) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index, fieldName, fieldValue) => {
    const updated = items.map((item, i) =>
      i === index ? { ...item, [fieldName]: fieldValue } : item
    );
    onChange(updated);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = itemIds.indexOf(active.id);
    const newIndex = itemIds.indexOf(over.id);
    onChange(arrayMove(items, oldIndex, newIndex));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-gray-700">
          {field.label || field.name}
          {items.length > 0 && (
            <span className="text-gray-400 font-normal ml-1">({items.length})</span>
          )}
        </label>
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
          {items.map((item, index) => (
            <SortableItem
              key={itemIds[index]}
              id={itemIds[index]}
              index={index}
              fields={subFields}
              itemData={item}
              onItemChange={handleItemChange}
              onRemove={handleRemove}
            />
          ))}
        </SortableContext>
      </DndContext>
      <button
        type="button"
        onClick={handleAdd}
        className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors"
      >
        + {field.add_button_label || 'Add Item'}
      </button>
    </div>
  );
}
