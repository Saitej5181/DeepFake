import type { LayerResult } from "../types";

export function computeTrustScore(
  pixel: LayerResult,
  deepfake: LayerResult,
  metadata: LayerResult
): { trustScore: number; verdict: "GENUINE" | "SUSPICIOUS" | "FORGED" } {
  const trustScore = Math.round(
    pixel.score * 0.40 +
    deepfake.score * 0.35 +
    metadata.score * 0.25
  );

  const verdict =
    trustScore >= 75 ? "GENUINE" :
    trustScore >= 45 ? "SUSPICIOUS" : "FORGED";

  return { trustScore, verdict };
}
