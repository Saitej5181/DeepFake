import React, { useEffect, useState } from "react";

export default function TrustScore({ result }: { result: any }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const { trustScore, pixelTamper, deepfakeFace, metadataFlags } = result;

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      if (current >= trustScore) {
        setAnimatedScore(trustScore);
        clearInterval(interval);
      } else {
        setAnimatedScore(current);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [trustScore]);

  const scoreColor = trustScore > 75 ? 'text-success' : trustScore > 40 ? 'text-warning' : 'text-danger';

  return (
    <div className="card p-6 h-full flex flex-col">
      <h3 className="font-semibold text-slate-800 mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-[20px] text-slate-400">verified_user</span>
        Overall Trust Score
      </h3>
      
      <div className="flex-1 flex flex-col items-center justify-center mb-8">
        <div className="relative flex items-center justify-center w-40 h-40">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
            <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="464" strokeDashoffset={464 - (464 * animatedScore) / 100} className={`${scoreColor} transition-all duration-500 ease-out`} strokeLinecap="round" />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className={`text-4xl font-bold ${scoreColor}`}>{animatedScore}%</span>
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">Confidence</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-5">
        <div>
          <div className="flex justify-between items-center text-sm mb-1.5">
            <span className="font-medium text-slate-700">Pixel Tampering</span>
            <span className="font-semibold text-slate-900">{pixelTamper?.score || 0}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${pixelTamper?.score || 0}%` }}></div>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between items-center text-sm mb-1.5">
            <span className="font-medium text-slate-700">DeepFake Face Scan</span>
            <span className="font-semibold text-slate-900">{deepfakeFace?.score || 0}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full transition-all duration-1000" style={{ width: `${deepfakeFace?.score || 0}%` }}></div>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between items-center text-sm mb-1.5">
            <span className="font-medium text-slate-700">Metadata Forensics</span>
            <span className="font-semibold text-slate-900">{metadataFlags?.score || 0}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-teal-500 rounded-full transition-all duration-1000" style={{ width: `${metadataFlags?.score || 0}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
