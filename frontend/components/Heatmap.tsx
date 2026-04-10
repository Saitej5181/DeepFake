import React, { useEffect, useRef, useState } from "react";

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
        const color = r.severity === "high" ? "#ef4444" : "#f59e0b";
        ctx.fillStyle = r.severity === "high" ? "rgba(239, 68, 68, 0.15)" : "rgba(245, 158, 11, 0.15)";
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        
        ctx.fillRect(x, y, w, h);
        ctx.strokeRect(x, y, w, h);

        ctx.fillStyle = color;
        ctx.font = "bold 14px Inter";
        
        const textY = y > 30 ? y - 8 : y + h + 20;
        ctx.fillText(r.label, x, textY);
        
        ctx.restore();
      }, i * 200);
    });
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex border-b border-slate-200 bg-slate-50">
        <div className="flex-1 p-3 text-center border-r border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">Original Document</div>
        <div className="flex-1 p-3 text-center text-xs font-semibold uppercase tracking-wider text-primary">Tampering Heatmap</div>
      </div>
      <div className="flex aspect-video relative bg-slate-100">
        <div className="w-1/2 relative overflow-hidden border-r border-slate-200">
          {imgSrc && <img alt="Original Document" className="w-full h-full object-contain p-4" src={imgSrc} />}
        </div>
        <div className="w-1/2 relative overflow-hidden flex justify-center items-center">
          {scanning ? (
            <div className="flex flex-col items-center gap-3 text-slate-500">
              <div className="spinner" style={{ width: '24px', height: '24px', borderWidth: '2px' }}></div>
              <span className="text-sm font-medium">Analyzing spatial distribution...</span>
            </div>
          ) : (
            <>
              {imgSrc && <img ref={imgRef} alt="Analyzed Document" className="w-full h-full object-contain p-4" src={imgSrc} />}
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full p-4 pointer-events-none"></canvas>
            </>
          )}
        </div>
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center bg-white shadow bg-opacity-95 px-4 py-2 rounded-full border border-slate-200">
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-danger"></div>
              <span className="text-xs font-semibold text-slate-700">Flagged Regions</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
