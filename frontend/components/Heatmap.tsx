import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Heatmap({ file, regions }: { file: File, regions: any[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgSrc, setImgSrc] = useState<string>("");
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setImgSrc(objectUrl);
    
    const timer = setTimeout(() => {
      setScanning(false);
      drawHeatmap();
    }, 1500);

    return () => {
      URL.revokeObjectURL(objectUrl);
      clearTimeout(timer);
    };
  }, [file]);

  const drawHeatmap = () => {
    if (!canvasRef.current || !imgRef.current) return;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    
    canvas.width = img.width;
    canvas.height = img.height;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!regions || regions.length === 0) return;

    regions.forEach((r, i) => {
      setTimeout(() => {
        const x = (r.x / 100) * canvas.width;
        const y = (r.y / 100) * canvas.height;
        const w = (r.w / 100) * canvas.width;
        const h = (r.h / 100) * canvas.height;

        ctx.save();
        const color = r.severity === "high" ? "#EF4444" : "#F59E0B";
        ctx.fillStyle = r.severity === "high" ? "rgba(239, 68, 68, 0.15)" : "rgba(245, 158, 11, 0.15)";
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 15;
        ctx.shadowColor = color;
        
        ctx.fillRect(x, y, w, h);
        ctx.strokeRect(x, y, w, h);

        ctx.fillStyle = color;
        ctx.font = "bold 14px Inter";
        ctx.shadowBlur = 5;
        
        const textY = y > 30 ? y - 10 : y + h + 20;
        ctx.fillText(r.label, x, textY);
        
        ctx.restore();
      }, i * 200);
    });
  };

  return (
    <motion.div 
      className="glass-strong rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex border-b border-white/10 bg-white/5">
        <div className="flex-1 p-4 text-center border-r border-white/10">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Original</span>
        </div>
        <div className="flex-1 p-4 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Analysis</span>
        </div>
      </div>
      
      <div className="flex aspect-video relative bg-black/20">
        <div className="w-1/2 relative overflow-hidden border-r border-white/10">
          {imgSrc && (
            <motion.img 
              alt="Original" 
              className="w-full h-full object-contain p-4" 
              src={imgSrc}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}
        </div>
        
        <div className="w-1/2 relative overflow-hidden flex justify-center items-center">
          {scanning ? (
            <motion.div 
              className="flex flex-col items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="relative">
                <div className="spinner"></div>
              </div>
              <div className="text-center">
                <span className="text-sm font-semibold text-cyan-400 block">Scanning...</span>
                <span className="text-xs text-gray-400 mt-1 block">Detecting anomalies</span>
              </div>
            </motion.div>
          ) : (
            <>
              {imgSrc && (
                <img 
                  ref={imgRef} 
                  alt="Analyzed" 
                  className="w-full h-full object-contain p-4" 
                  src={imgSrc}
                />
              )}
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full p-4 pointer-events-none"></canvas>
            </>
          )}
        </div>
        
        {!scanning && regions && regions.length > 0 && (
          <motion.div 
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-4 glass-strong px-5 py-2.5 rounded-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-red-500 glow-red"></div>
              <span className="text-xs font-bold text-white">High Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-yellow-500"></div>
              <span className="text-xs font-bold text-white">Medium Risk</span>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
