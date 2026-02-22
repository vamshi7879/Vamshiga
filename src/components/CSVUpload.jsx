import React, { useRef, useState } from 'react';
import { Upload, FileText, X } from 'lucide-react';

const CSVUpload = ({ onFileProcessed }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'text/csv') {
      handleFile(droppedFile);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      handleFile(selectedFile);
    }
  };

  const handleFile = (file) => {
    setFile(file);
    
    // Read preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split('\n').slice(0, 6).join('\n');
      setPreview(lines);
    };
    reader.readAsText(file);
  };

  const handleProcess = () => {
    if (file) {
      onFileProcessed(file);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-lg shadow-2xl border-2 border-yellow-400/50 p-4 h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-yellow-600 flex items-center gap-2">
        <Upload className="h-5 w-5" />
        CSV Upload
      </h2>
      
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
          isDragging
            ? 'border-yellow-400 bg-yellow-400/10 shadow-lg scale-105'
            : 'border-yellow-400/50 hover:border-yellow-400 bg-gray-700/20'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {file ? (
          <div className="space-y-3">
            <FileText className="mx-auto h-12 w-12 text-yellow-400" />
            <p className="text-sm font-medium text-white">{file.name}</p>
            <p className="text-xs text-gray-300">
              {(file.size / 1024).toFixed(2)} KB
            </p>
            <button
              onClick={handleClear}
              className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1 mx-auto transition-colors"
            >
              <X className="h-4 w-4" />
              Remove
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <Upload className="mx-auto h-12 w-12 text-yellow-400/70" />
            <div>
              <p className="text-sm text-gray-300 mb-1">
                Drag and drop CSV file here
              </p>
              <p className="text-xs text-gray-400 mb-3">or</p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 rounded-lg hover:from-yellow-500 hover:to-yellow-600 text-sm font-semibold shadow-md transition-all transform hover:scale-105"
              >
                Browse Files
              </button>
            </div>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {preview && (
        <div className="mt-4 flex-1 overflow-hidden flex flex-col">
          <h3 className="text-sm font-semibold text-yellow-600 mb-2">Preview</h3>
          <div className="flex-1 overflow-auto bg-gray-900/50 rounded p-3 border border-yellow-400/20">
            <pre className="text-xs text-gray-300 whitespace-pre-wrap font-mono">
              {preview}
            </pre>
          </div>
        </div>
      )}

      {file && (
        <button
          onClick={handleProcess}
          className="mt-4 w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 py-3 px-4 rounded-lg hover:from-yellow-500 hover:to-yellow-600 font-bold transition-all shadow-lg transform hover:scale-105"
        >
          Process & Visualize
        </button>
      )}
    </div>
  );
};

export default CSVUpload;

