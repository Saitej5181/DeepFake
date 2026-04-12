import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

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

  const getScoreColor = () => {
    if (trustScore > 75) return { text: 'text-green-400', gradient: '#22C55E', glow: 'glow-green' };
    if (trustScore > 40) return { text: 'text-yellow-400', gradient: '#F59E0B', glow: 'glow-yellow' };
    return { text: 'text-red-400', gradient: '#EF4444', glow: 'glow-red' };
  };

  const scoreStyle = getScoreColor();

  return (
    <motion.div 
      className="glass-strong rounded-2xl p-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
          <span className="material-symbols-outlined text-blue-400">verified_user</span>
        </div>
        <h3 className="text-lg font-bold text-white">Authenticity Score</h3>
      </div>
      
      {/* Large circular score */}
      <div className="flex flex-col items-center mb-8">
        <motion.div 
          className={`relative w-48 h-48 ${scoreStyle.glow}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <svg className="w-full h-full transform -rotate-90">
            <circle 
              cx="96" 
              cy="96" 
              r="88" 
              stroke="rgba(255, 255, 255, 0.05)" 
              strokeWidth="12" 
              fill="transparent" 
            />
            <motion.circle 
              cx="96" 
              cy="96" 
              r="88" 
              stroke={scoreStyle.gradient}
              strokeWidth="12" 
              fill="transparent" 
              strokeDasharray="553" 
              strokeDashoffset={553 - (553 * animatedScore) / 100}
              className="progress-ring-circle"
              strokeLinecap="round"
              initial={{ strokeDashoffset: 553 }}
              animate={{ strokeDashoffset: 553 - (553 * animatedScore) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span 
              className={`text-6xl font-black ${scoreStyle.text}`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              {animatedScore}%
            </motion.span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Authentic</span>
          </div>
        </motion.div>

        {/* Risk badge */}
        <motion.div 
          className={`mt-4 px-4 py-2 rounded-full glass ${
            trustScore < 50 ? 'glow-red' : trustScore < 80 ? 'glow-yellow' : 'glow-green'
          }`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <span className={`text-sm font-bold ${scoreStyle.text}`}>
            {trustScore < 50 ? 'High Risk Detected' : trustScore < 80 ? 'Medium Risk Detected' : 'Low Risk'}
          </span>
        </motion.div>
      </div>
      
      {/* Sub-scores */}
      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="flex justify-between items-center text-sm mb-2">
            <span className="text-gray-300 font-medium">Pixel Analysis</span>
            <span className="font-bold text-white">{pixelTamper?.score || 0}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
              initial={{ width: 0 }}
              animate={{ width: `${pixelTamper?.score || 0}%` }}
              transition={{ duration: 1, delay: 1 }}
            />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.0 }}
        >
          <div className="flex justify-between items-center text-sm mb-2">
            <span className="text-gray-300 font-medium">DeepFake Scan</span>
            <span className="font-bold text-white">{deepfakeFace?.score || 0}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ width: 0 }}
              animate={{ width: `${deepfakeFace?.score || 0}%` }}
              transition={{ duration: 1, delay: 1.1 }}
            />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1 }}
        >
          <div className="flex justify-between items-center text-sm mb-2">
            <span className="text-gray-300 font-medium">Metadata Check</span>
            <span className="font-bold text-white">{metadataFlags?.score || 0}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-teal-500 to-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${metadataFlags?.score || 0}%` }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
