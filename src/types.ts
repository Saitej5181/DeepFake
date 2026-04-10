export interface AnalysisResult {
  id: string;
  filename: string;
  trustScore: number;           // 0-100 (100 = fully trusted)
  verdict: "GENUINE" | "SUSPICIOUS" | "FORGED";
  pixelTamper: LayerResult;     // pixel-level tampering
  deepfakeFace: LayerResult;    // face/photo authenticity
  metadataFlags: LayerResult;   // document metadata analysis
  suspiciousRegions: Region[];  // bounding boxes for heatmap
  reportPath: string;           // path to generated PDF
  analyzedAt: string;           // ISO timestamp
}

export interface LayerResult {
  score: number;      // 0-100 for this layer
  confidence: number; // 0-1
  flags: string[];    // list of detected issues
  summary: string;    // one-line human readable
}

export interface Region {
  x: number; y: number; w: number; h: number;
  label: string;   // e.g. "Font inconsistency"
  severity: "low" | "medium" | "high";
}
