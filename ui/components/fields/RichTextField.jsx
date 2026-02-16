import React, { useRef, useCallback } from 'react';

export default function RichTextField({ field, value, onChange }) {
  const editorRef = useRef(null);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange]);

  const execCommand = (command, val = null) => {
    document.execCommand(command, false, val);
    editorRef.current?.focus();
    handleInput();
  };

  const handleLink = () => {
    const url = prompt('Enter URL:');
    if (url) execCommand('createLink', url);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {field.label || field.name}
      </label>
      <div className="border border-gray-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
        <div className="flex gap-1 px-2 py-1.5 bg-gray-50 border-b border-gray-200">
          <button type="button" onClick={() => execCommand('bold')} className="px-2 py-0.5 text-sm font-bold text-gray-600 hover:bg-gray-200 rounded" title="Bold">B</button>
          <button type="button" onClick={() => execCommand('italic')} className="px-2 py-0.5 text-sm italic text-gray-600 hover:bg-gray-200 rounded" title="Italic">I</button>
          <button type="button" onClick={handleLink} className="px-2 py-0.5 text-sm text-blue-500 hover:bg-gray-200 rounded" title="Link">Link</button>
          <span className="w-px bg-gray-300 mx-1" />
          <button type="button" onClick={() => execCommand('insertUnorderedList')} className="px-2 py-0.5 text-sm text-gray-600 hover:bg-gray-200 rounded" title="Bullet list">• List</button>
          <button type="button" onClick={() => execCommand('insertOrderedList')} className="px-2 py-0.5 text-sm text-gray-600 hover:bg-gray-200 rounded" title="Numbered list">1. List</button>
        </div>
        <div
          ref={editorRef}
          contentEditable
          className="richtext-editor px-3 py-2 text-sm min-h-[120px] focus:outline-none"
          onInput={handleInput}
          dangerouslySetInnerHTML={{ __html: value || '' }}
        />
      </div>
    </div>
  );
}
