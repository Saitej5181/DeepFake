import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Upload from "./components/Upload";
import TrustScore from "./components/TrustScore";
import Heatmap from "./components/Heatmap";
import AIChat from "./components/AIChat";
import LandingAnimation from "./components/LandingAnimation";
import MedVerifyAI from "./components/MedVerifyAI";

type ViewMode = "docguard" | "medverify";

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("docguard");

  const analyze = async (f: File) => {
    setFile(f); 
    setLoading(true);
    const form = new FormData();
    form.append("file", f);
    try {
      const res = await fetch("http://localhost:3000/analyze", { method: "POST", body: form });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setFile(null);
  }

  // Show landing animation on first load
  if (showLanding) {
    return <LandingAnimation onComplete={() => setShowLanding(false)} />;
  }

  // Show MedVerify interface
  if (viewMode === "medverify") {
    return <MedVerifyAI />;
  }

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0B1220] via-[#0F1729] to-[#0B1220] font-sans text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 glass-strong flex flex-col items-center py-6 border-r border-white/10">
        <div className="mb-12">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center glow-blue">
            <span className="material-symbols-outlined text-white text-2xl">verified</span>
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-4">
          <motion.div 
            className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center cursor-pointer glow-blue"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="material-symbols-outlined text-blue-400">dashboard</span>
          </motion.div>
          <motion.div 
            className="w-12 h-12 rounded-xl glass flex items-center justify-center cursor-pointer hover:bg-white/5"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="material-symbols-outlined text-gray-400">description</span>
          </motion.div>
          <motion.div 
            className="w-12 h-12 rounded-xl glass flex items-center justify-center cursor-pointer hover:bg-white/5"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="material-symbols-outlined text-gray-400">face</span>
          </motion.div>
          <motion.div 
            className="w-12 h-12 rounded-xl glass flex items-center justify-center cursor-pointer hover:bg-white/5"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="material-symbols-outlined text-gray-400">assessment</span>
          </motion.div>
        </nav>

        <motion.button
          onClick={reset}
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center cursor-pointer glow-blue"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="material-symbols-outlined text-white">add</span>
        </motion.button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-20 glass-strong border-b border-white/10 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              MedVerify AI
            </h1>
            
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 ml-6">
              <button
                onClick={() => setViewMode("docguard" as ViewMode)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  (viewMode as string) === "docguard"
                    ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                DocGuard
              </button>
              <button
                onClick={() => setViewMode("medverify" as ViewMode)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  (viewMode as string) === "medverify"
                    ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                MedVerify
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-400">
              {result && (
                <span>
                  Risk Level: <span className={`font-semibold ${
                    result.trustScore < 50 ? 'text-red-400' : 
                    result.trustScore < 80 ? 'text-yellow-400' : 
                    'text-green-400'
                  }`}>
                    {result.trustScore < 50 ? 'High' : result.trustScore < 80 ? 'Medium' : 'Low'}
                  </span>
                </span>
              )}
            </div>
            <div className="w-10 h-10 rounded-full glass flex items-center justify-center">
              <span className="material-symbols-outlined text-gray-400">person</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                key="upload"
                className="h-full flex items-center justify-center"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
              >
                <div className="w-full max-w-4xl">
                  <Upload onFile={analyze} loading={loading} />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="results"
                className="max-w-7xl mx-auto"
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="grid grid-cols-12 gap-6">
                  {/* Main Content */}
                  <div className="col-span-12 lg:col-span-8 space-y-6">
                    {/* Document Viewer */}
                    <Heatmap file={file!} regions={result.suspiciousRegions || []} />
                    
                    {/* AI Reasoning Engine */}
                    <motion.div 
                      className="glass-strong rounded-2xl p-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                          <span className="material-symbols-outlined text-cyan-400">psychology</span>
                        </div>
                        <h3 className="text-lg font-bold text-white">AI Reasoning Engine</h3>
                      </div>
                      
                      <div className="space-y-3">
                        {result.pixelTamper?.flags?.slice(0, 3).map((flag: string, idx: number) => (
                          <motion.div 
                            key={idx}
                            className="flex items-start gap-3 p-4 glass rounded-xl"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + idx * 0.1 }}
                          >
                            <span className="material-symbols-outlined text-yellow-400 text-xl">warning</span>
                            <div className="flex-1">
                              <p className="text-sm text-white font-medium typing">{flag}</p>
                            </div>
                          </motion.div>
                        ))}
                        
                        {(!result.pixelTamper?.flags || result.pixelTamper.flags.length === 0) && (
                          <motion.div 
                            className="flex items-start gap-3 p-4 glass rounded-xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <span className="material-symbols-outlined text-green-400 text-xl">check_circle</span>
                            <p className="text-sm text-green-400 font-medium">No critical anomalies detected</p>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  </div>

                  {/* Sidebar */}
                  <div className="col-span-12 lg:col-span-4 space-y-6">
                    {/* Trust Score */}
                    <TrustScore result={result} />
                    
                    {/* Analysis Steps */}
                    <motion.div 
                      className="glass-strong rounded-2xl p-6"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h4 className="font-bold text-white mb-6 flex items-center gap-2">
                        <span className="material-symbols-outlined text-cyan-400">timeline</span>
                        Validation Steps
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-green-400 text-sm">check</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">Metadata Analysis</p>
                            <p className="text-xs text-gray-400">Complete</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${result.pixelTamper?.score > 70 ? 'bg-green-500/20' : 'bg-yellow-500/20'} flex items-center justify-center`}>
                            <span className={`material-symbols-outlined ${result.pixelTamper?.score > 70 ? 'text-green-400' : 'text-yellow-400'} text-sm`}>
                              {result.pixelTamper?.score > 70 ? 'check' : 'warning'}
                            </span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">Visual Forensics</p>
                            <p className="text-xs text-gray-400">{result.pixelTamper?.score}%</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${result.deepfakeFace?.score > 70 ? 'bg-green-500/20' : 'bg-yellow-500/20'} flex items-center justify-center`}>
                            <span className={`material-symbols-outlined ${result.deepfakeFace?.score > 70 ? 'text-green-400' : 'text-yellow-400'} text-sm`}>
                              {result.deepfakeFace?.score > 70 ? 'check' : 'warning'}
                            </span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">Deep Learning Scan</p>
                            <p className="text-xs text-gray-400">{result.deepfakeFace?.score}%</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${result.metadataFlags?.score > 70 ? 'bg-green-500/20' : 'bg-yellow-500/20'} flex items-center justify-center`}>
                            <span className={`material-symbols-outlined ${result.metadataFlags?.score > 70 ? 'text-green-400' : 'text-yellow-400'} text-sm`}>
                              {result.metadataFlags?.score > 70 ? 'check' : 'warning'}
                            </span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">Healthcare Validation</p>
                            <p className="text-xs text-gray-400">{result.metadataFlags?.score}%</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* AI Chat */}
      <AIChat result={result} />
    </div>
  );
}
