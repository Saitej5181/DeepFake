import React, { useCallback, useState } from "react";
import { ScanSearch, UploadCloud } from "lucide-react";
import { motion } from "framer-motion";

export default function Upload({ onFile, loading }: { onFile: (f: File) => void, loading: boolean }) {
  const [isDrag, setIsDrag] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDrag(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const fileItem = e.dataTransfer.files.item(0);
      if (fileItem) onFile(fileItem);
    }
  }, [onFile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const fileItem = e.target.files.item(0);
      if (fileItem) onFile(fileItem);
    }
  };

  if (loading) {
    return (
      <motion.div 
        className="flex flex-col items-center justify-center p-12 space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="spinner"></div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-slate-800">Processing Document</h3>
          <p className="text-sm text-slate-500 mt-2">
            Running structural and metadata forensic analysis...
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div 
      className={`upload-area w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-12 text-center cursor-pointer ${isDrag ? "dragging" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setIsDrag(true); }}
      onDragLeave={(e) => { e.preventDefault(); setIsDrag(false); }}
      onDrop={handleDrop}
      onClick={() => document.getElementById("file-upload")?.click()}
    >
      <div className="bg-blue-50 p-4 rounded-full mb-4">
        <UploadCloud className="w-10 h-10 text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">Upload Document for Analysis</h3>
      <p className="text-slate-500 mb-6 max-w-sm">
        Drag and drop any Aadhaar card, medical certificate, or lab report (PDF, JPG, PNG)
      </p>
      
      <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
        Browse Files
      </button>
      
      <input 
        id="file-upload" 
        type="file" 
        onChange={handleChange} 
        style={{ display: "none" }} 
        accept="image/*,application/pdf"
      />
    </div>
  );
}
