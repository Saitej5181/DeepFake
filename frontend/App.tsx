import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Upload from "./components/Upload";
import TrustScore from "./components/TrustScore";
import Heatmap from "./components/Heatmap";

export default function App() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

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

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-900">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col pt-6 flex-shrink-0">
        <div className="px-6 mb-8 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
            DF
          </div>
          <h1 className="text-xl font-bold text-slate-800">DocuGuard</h1>
        </div>
        <nav className="flex-1 space-y-1 px-4">
          <div className="cursor-pointer bg-blue-50 text-blue-700 font-medium py-2.5 px-4 rounded-lg flex items-center gap-3">
            <span className="material-symbols-outlined text-xl">dashboard</span>
            <span>Dashboard</span>
          </div>
          <div className="cursor-pointer text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium py-2.5 px-4 rounded-lg flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined text-xl">database</span>
            <span>Database</span>
          </div>
          <div className="cursor-pointer text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium py-2.5 px-4 rounded-lg flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined text-xl">inventory_2</span>
            <span>Archive</span>
          </div>
          <div className="cursor-pointer text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium py-2.5 px-4 rounded-lg flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined text-xl">settings</span>
            <span>Settings</span>
          </div>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button onClick={reset} className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors">
            <span className="material-symbols-outlined text-[20px]">add</span>
            {result ? "New Scan" : "Initialize"}
          </button>
        </div>
      </aside>

      {/* Main Viewport */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top App Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex justify-between items-center px-8 z-10 flex-shrink-0">
          <div className="flex items-center gap-6">
            <h2 className="text-lg font-semibold text-slate-800">Authentication Portal</h2>
            <div className="hidden lg:flex items-center gap-4 text-xs font-medium bg-slate-100 px-3 py-1.5 rounded-full text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-success"></span> System Online
              </span>
              <span className="text-slate-300">|</span>
              <span>
                Threat Level: {result ? (result.trustScore < 50 ? <span className="text-danger font-semibold">High</span> : result.trustScore < 80 ? <span className="text-warning font-semibold">Medium</span> : <span className="text-success font-semibold">Low</span>) : 'Idle'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-slate-400 hover:text-slate-600 cursor-pointer transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-200 border border-slate-300 overflow-hidden">
               <img alt="Analyst Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDed4PxOtDh9nVMtuukYZTzsNii7aqlWUjZGBVjtNUZhtoyqroOH8mVdtOGhx_72Y9p-TJDHjiLBeBg_pvGWuhZY4lsrl9YSWwIZh6ACamPzcsWT2STzZ8jvunhUcMXQxC4bVxWhnkh7JkqR4Kc7ZOUtphoy-cITCdt1C9duclksjSblvhp865lbmjgxJONXfP--Bi56iQum3HbZVJbuWvynu2TSxNBpBq9SJ4xmF16QMfrzokV9zcV8tzyJOhkiiyGqDzKwezXyw8"/>
            </div>
          </div>
        </header>

        {/* Dashboard Content Grid */}
        <section className="flex-1 overflow-y-auto p-8 content-start relative z-0">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                key="upload"
                className="w-full h-full flex justify-center items-center"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              >
                <div className="card max-w-2xl w-full">
                  <Upload onFile={analyze} loading={loading} />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="dashboard"
                className="max-w-6xl mx-auto w-full grid grid-cols-12 gap-6 pb-12"
                initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              >
                {/* Header row for details */}
                <div className="col-span-12 flex justify-between items-end mb-2">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800">Analysis Report</h3>
                    <p className="text-slate-500 mt-1">File: <span className="font-medium text-slate-700">{result.filename}</span></p>
                  </div>
                  <button className="text-sm font-medium text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[18px]">download</span>
                    Export PDF
                  </button>
                </div>

                {/* Main Visualizations */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                  <Heatmap file={file!} regions={result.suspiciousRegions || []} />
                  
                  {/* Summary Callout */}
                  <div className={`p-4 rounded-xl border ${result.trustScore < 50 ? 'bg-red-50 border-red-200' : result.trustScore < 80 ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
                    <h4 className={`font-semibold ${result.trustScore < 50 ? 'text-red-800' : result.trustScore < 80 ? 'text-amber-800' : 'text-emerald-800'}`}>
                      {result.trustScore < 50 ? 'Critical Finding: High Probability of Forgery' : result.trustScore < 80 ? 'Warning: Anomalies Detected' : 'Clear: No obvious signs of tampering passed limits.'}
                    </h4>
                    <p className={`text-sm mt-1 ${result.trustScore < 50 ? 'text-red-700' : result.trustScore < 80 ? 'text-amber-700' : 'text-emerald-700'}`}>
                      Our system analyzed the file structure, metadata, and pixel distribution. Check the forensic timeline for step-by-step audit results.
                    </p>
                  </div>
                </div>

                {/* Side Panel */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                  <TrustScore result={result} />
                  
                  {/* Clean Forensic Timeline */}
                  <div className="card p-6">
                    <h3 className="font-semibold text-slate-800 mb-5 flex items-center gap-2">
                      <span className="material-symbols-outlined text-[20px] text-slate-400">history</span>
                      Forensic Audit Trail
                    </h3>
                    <div className="space-y-6 relative border-l-2 border-slate-100 ml-3">
                      <div className="relative pl-6">
                        <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-success ring-4 ring-white"></div>
                        <h4 className="text-sm font-semibold text-slate-700">File Ingestion</h4>
                        <p className="text-xs text-slate-500 mt-1">Format analyzed. Origin confirmed.</p>
                      </div>
                      <div className="relative pl-6">
                        <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-white"></div>
                        <h4 className="text-sm font-semibold text-slate-700">Pixel Tampering Checks</h4>
                        <p className="text-xs text-slate-500 mt-1">Score: {result.pixelTamper?.score}</p>
                      </div>
                      <div className="relative pl-6">
                        <div className={`absolute left-[-9px] top-1 w-4 h-4 rounded-full ${result.deepfakeFace?.score > 80 ? 'bg-success' : 'bg-warning'} ring-4 ring-white`}></div>
                        <h4 className="text-sm font-semibold text-slate-700">DeepFake Face Scan</h4>
                        <p className="text-xs text-slate-500 mt-1">Score: {result.deepfakeFace?.score}</p>
                      </div>
                      <div className="relative pl-6">
                        <div className={`absolute left-[-9px] top-1 w-4 h-4 rounded-full ${result.metadataFlags?.score > 80 ? 'bg-success' : 'bg-warning'} ring-4 ring-white`}></div>
                        <h4 className="text-sm font-semibold text-slate-700">Metadata Forensics</h4>
                        <p className="text-xs text-slate-500 mt-1">Score: {result.metadataFlags?.score}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}

