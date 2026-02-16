import React, { useState, useEffect, useRef } from 'react';
import { api } from '../lib/api.js';

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function MediaLibrary({ onSelect, onClose }) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const loadFiles = async () => {
    try {
      const data = await api.getMedia();
      setFiles(data);
    } catch { /* empty */ }
    setLoading(false);
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result = await api.uploadMedia(file);
      await loadFiles();
      onSelect(result.publicUrl);
    } catch {
      alert('Upload failed');
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = async (filename, e) => {
    e.stopPropagation();
    try {
      await api.deleteMedia(filename);
      await loadFiles();
    } catch { /* empty */ }
  };

  const isImage = (mimetype) => mimetype?.startsWith('image/');

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h3 className="font-semibold text-lg">Media Library</h3>
          <div className="flex items-center gap-3">
            <label className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer transition-colors">
              {uploading ? 'Uploading...' : 'Upload'}
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleUpload}
                disabled={uploading}
              />
            </label>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">
              ✕
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {loading ? (
            <div className="text-center text-gray-400 py-12">Loading...</div>
          ) : files.length === 0 ? (
            <div className="text-center text-gray-400 py-12">
              <div className="text-3xl mb-2">📁</div>
              <p>No media files yet. Upload one to get started.</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-3">
              {files.map(file => (
                <button
                  key={file.filename}
                  onClick={() => onSelect(file.publicUrl)}
                  className="group relative text-left border border-gray-200 rounded-lg overflow-hidden hover:border-blue-400 hover:shadow-md transition-all"
                >
                  <div className="aspect-square bg-gray-100 flex items-center justify-center">
                    {isImage(file.mimetype) ? (
                      <img src={file.publicUrl} alt={file.filename} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl text-gray-300">📄</span>
                    )}
                  </div>
                  <div className="px-2 py-1.5">
                    <div className="text-xs truncate text-gray-600">{file.filename}</div>
                    <div className="text-xs text-gray-400">{formatSize(file.size)}</div>
                  </div>
                  <button
                    onClick={(e) => handleDelete(file.filename, e)}
                    className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
