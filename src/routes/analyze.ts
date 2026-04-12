import { Elysia } from "elysia";
import { randomUUID } from "crypto";
import { parseDocument } from "../services/parser";
import { analyzePixelTampering, analyzeDeepFakeFace, analyzeMetadata } from "../services/claude";
import { computeTrustScore } from "../services/scorer";
import { saveResult } from "../db/database";
import fs from "fs";

export const analyzeRoute = new Elysia()
  .post("/analyze", async ({ body }: any) => {
    const file = body.file as File;
    if (!file) return { error: "No file uploaded" };

    const id = randomUUID();
    const uploadDir = "./uploads";
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const uploadPath = `./uploads/${id}_${file.name}`;
    fs.writeFileSync(uploadPath, Buffer.from(await file.arrayBuffer()));

    const { imagePath, metaInfo } = await parseDocument(uploadPath);

    const [pixelTamper, deepfakeFace, metadataFlags] = await Promise.all([
      analyzePixelTampering(imagePath),
      analyzeDeepFakeFace(imagePath),
      analyzeMetadata(imagePath, metaInfo)
    ]);

    const { trustScore, verdict } = computeTrustScore(pixelTamper, deepfakeFace, metadataFlags);

    // Mock suspicious regions for heatmap
    const suspiciousRegions = trustScore < 75 ? [
      { x: 20, y: 30, w: 10, h: 5, label: "Font inconsistency", severity: "medium" },
      { x: 50, y: 70, w: 15, h: 10, label: "Compression artifact", severity: "high" }
    ] : [];

    const result = {
      id, filename: file.name, trustScore, verdict,
      pixelTamper, deepfakeFace, metadataFlags,
      suspiciousRegions,
      reportPath: "",
      analyzedAt: new Date().toISOString()
    };
    saveResult(id, file.name, trustScore, verdict, result);

    // Clean up temporary normalized image
    try { fs.unlinkSync(imagePath); } catch { /* best-effort */ }

    return result;
  });
