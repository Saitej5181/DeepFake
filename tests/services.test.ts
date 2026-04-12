import { describe, it, expect } from "bun:test";
import { computeTrustScore } from "../src/services/scorer";
import type { LayerResult } from "../src/types";

describe("Service Tests", () => {
  describe("Trust Score Calculation", () => {
    it("should return high trust score for genuine document", () => {
      const pixelTamper: LayerResult = {
        score: 95,
        confidence: 0.9,
        flags: [],
        summary: "No tampering detected",
      };
      
      const deepfakeFace: LayerResult = {
        score: 90,
        confidence: 0.85,
        flags: [],
        summary: "Authentic face",
      };
      
      const metadataFlags: LayerResult = {
        score: 92,
        confidence: 0.88,
        flags: [],
        summary: "Metadata consistent",
      };
      
      const result = computeTrustScore(pixelTamper, deepfakeFace, metadataFlags);
      
      expect(result.trustScore).toBeGreaterThan(80);
      expect(result.verdict).toBe("GENUINE");
    });

    it("should return low trust score for forged document", () => {
      const pixelTamper: LayerResult = {
        score: 30,
        confidence: 0.9,
        flags: ["pixel-manipulation", "compression-artifacts"],
        summary: "Significant tampering",
      };
      
      const deepfakeFace: LayerResult = {
        score: 25,
        confidence: 0.85,
        flags: ["deepfake-detected"],
        summary: "Fake face",
      };
      
      const metadataFlags: LayerResult = {
        score: 40,
        confidence: 0.8,
        flags: ["metadata-mismatch"],
        summary: "Inconsistent metadata",
      };
      
      const result = computeTrustScore(pixelTamper, deepfakeFace, metadataFlags);
      
      expect(result.trustScore).toBeLessThan(50);
      expect(result.verdict).toBe("FORGED");
    });

    it("should return medium trust score for suspicious document", () => {
      const pixelTamper: LayerResult = {
        score: 65,
        confidence: 0.7,
        flags: ["minor-artifacts"],
        summary: "Some issues",
      };
      
      const deepfakeFace: LayerResult = {
        score: 70,
        confidence: 0.75,
        flags: [],
        summary: "Mostly authentic",
      };
      
      const metadataFlags: LayerResult = {
        score: 60,
        confidence: 0.65,
        flags: ["timestamp-anomaly"],
        summary: "Minor inconsistencies",
      };
      
      const result = computeTrustScore(pixelTamper, deepfakeFace, metadataFlags);
      
      expect(result.trustScore).toBeGreaterThanOrEqual(50);
      expect(result.trustScore).toBeLessThanOrEqual(80);
      expect(result.verdict).toBe("SUSPICIOUS");
    });

    it("should handle edge case with all zero scores", () => {
      const layer: LayerResult = {
        score: 0,
        confidence: 0,
        flags: ["critical-failure"],
        summary: "Analysis failed",
      };
      
      const result = computeTrustScore(layer, layer, layer);
      
      expect(result.trustScore).toBe(0);
      expect(result.verdict).toBe("FORGED");
    });

    it("should handle edge case with all perfect scores", () => {
      const layer: LayerResult = {
        score: 100,
        confidence: 1.0,
        flags: [],
        summary: "Perfect",
      };
      
      const result = computeTrustScore(layer, layer, layer);
      
      expect(result.trustScore).toBe(100);
      expect(result.verdict).toBe("GENUINE");
    });
  });
});
