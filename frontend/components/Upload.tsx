import React, { useCallback, useState } from "react";
import { UploadCloud } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SCAN_STEPS = [
  { id: 1, label: "Metadata Analysis", delay: 0 },
  { id: 2, label: "Visual Forensics", delay: 500 },
  { id: 3, label: "Deep Learning Scan", delay: 1000 },
  { id: 4, label: "Healthcare Validation", delay: 1500 }
];

export default function Upload({ onFile, loading }: { onFile: (f: File) => void, loading: boolean }) {
  const [isDrag, setIsDrag] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  React.useEffect(() => {
    if (loading) {
      SCAN_STEPS.forEach((step) => {
        setTimeout(() => {
          setCompletedSteps(prev => [...prev, step.id]);
        }, step.delay);
      });
    } else {
      setCompletedSteps([]);
    }
  }, [loading]);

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
        className="glass-strong rounded-3xl p-12 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {/* Scanning line */}
        <div className="scan-line"></div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 grid-overlay opacity-30"></div>
        
        <div className="relative z-10 flex flex-col items-center space-y-8">
          {/* Animated icon */}
          <motion.div 
            className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center pulse-glow"
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(59, 130, 246, 0.3)',
                '0 0 40px rgba(59, 130, 246, 0.6)',
                '0 0 20px rgba(59, 130, 246, 0.3)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="material-symbols-outlined text-cyan-400 text-5xl">analytics</span>
          </motion.div>

          {/* Status text */}
          <div className="text-center">
            <motion.h3 
              className="text-2xl font-bold text-white mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Analyzing with AI...
            </motion.h3>
            <motion.p 
              className="text-cyan-400 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Advanced forensic analysis in progress
            </motion.p>
          </div>

          {/* Step indicators */}
          <div className="w-full max-w-md space-y-3">
            {SCAN_STEPS.map((step) => {
              const isCompleted = completedSteps.includes(step.id);
              const isActive = completedSteps.length === step.id - 1;
              
              return (
                <motion.div
                  key={step.id}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                    isCompleted ? 'glass-strong' : isActive ? 'glass' : 'glass opacity-50'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: step.delay / 1000 }}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isCompleted ? 'bg-green-500/20' : isActive ? 'bg-blue-500/20 animate-pulse' : 'bg-gray-500/20'
                  }`}>
                    {isCompleted ? (
                      <span className="material-symbols-outlined text-green-400 text-lg">check</span>
                    ) : (
                      <span className="material-symbols-outlined text-blue-400 text-lg">
                        {isActive ? 'sync' : 'radio_button_unchecked'}
                      </span>
                    )}
                  </div>
                  <span className={`text-sm font-medium flex-1 ${
                    isCompleted ? 'text-white' : isActive ? 'text-cyan-400' : 'text-gray-500'
                  }`}>
                    {step.label}
                  </span>
                  {isCompleted && (
                    <span className="text-xs text-green-400 font-semibold">✓</span>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Progress bar */}
          <div className="w-full max-w-md">
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                initial={{ width: "0%" }}
                animate={{ width: `${(completedSteps.length / SCAN_STEPS.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`upload-area glass-strong rounded-3xl p-16 text-center cursor-pointer relative overflow-hidden ${
        isDrag ? 'dragging' : ''
      }`}
      onDragOver={(e) => { e.preventDefault(); setIsDrag(true); }}
      onDragLeave={(e) => { e.preventDefault(); setIsDrag(false); }}
      onDrop={handleDrop}
      onClick={() => document.getElementById("file-upload")?.click()}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
    >
      {/* Animated background */}
      <div className="absolute inset-0 grid-overlay opacity-10"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <motion.div 
          className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-6"
          animate={{ 
            boxShadow: isDrag 
              ? ['0 0 20px rgba(34, 211, 238, 0.5)', '0 0 40px rgba(34, 211, 238, 0.8)', '0 0 20px rgba(34, 211, 238, 0.5)']
              : '0 0 20px rgba(34, 211, 238, 0.3)'
          }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <UploadCloud className="w-12 h-12 text-cyan-400" />
        </motion.div>
        
        <h3 className="text-2xl font-bold text-white mb-3">
          {isDrag ? 'Drop to Analyze' : 'Drop medical document or video here'}
        </h3>
        <p className="text-gray-400 mb-2 max-w-md">
          Upload any medical certificate, lab report, or video for AI-powered verification
        </p>
        <p className="text-cyan-400 text-sm mb-8 font-medium">
          Supported: PDF • JPG • PNG • MP4
        </p>
        
        <motion.button 
          className="btn-primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Browse Files
        </motion.button>
      </div>
      
      <input 
        id="file-upload" 
        type="file" 
        onChange={handleChange} 
        style={{ display: "none" }} 
        accept="image/*,application/pdf,video/*"
      />
    </motion.div>
  );
}
