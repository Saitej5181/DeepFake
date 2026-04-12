import Anthropic from "@anthropic-ai/sdk";
import type { LayerResult } from "../types";
import fs from "fs";
import path from "path";

const client = new Anthropic({ apiKey: Bun.env.ANTHROPIC_API_KEY });

function toBase64(imagePath: string): string {
  return Buffer.from(fs.readFileSync(imagePath)).toString("base64");
}

function getMediaType(imagePath: string): "image/jpeg" | "image/png" | "image/gif" | "image/webp" {
  const ext = path.extname(imagePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".gif") return "image/gif";
  if (ext === ".webp") return "image/webp";
  return "image/jpeg";
}

export async function analyzePixelTampering(imagePath: string): Promise<LayerResult> {
  const response = await client.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 600,
    messages: [{
      role: "user",
      content: [
        { type: "image", source: { type: "base64", media_type: "image/jpeg", data: toBase64(imagePath) } },
        { type: "text", text: `Analyze this document image for pixel-level forgery signs. Check: 1) Inconsistent JPEG compression artifacts 2) Copy-paste cloning regions 3) Splicing seams 4) Unnatural noise patterns 5) Font inconsistencies 6) Alignment anomalies. Respond ONLY as JSON: { "score": 0-100, "confidence": 0-1, "flags": string[], "summary": string }` }
      ]
    }]
  });
  const block = response.content[0];
  const text = block?.type === "text" ? block.text : "{}";
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

export async function analyzeDeepFakeFace(imagePath: string): Promise<LayerResult> {
  const response = await client.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 600,
    messages: [{
      role: "user",
      content: [
        { type: "image", source: { type: "base64", media_type: "image/jpeg", data: toBase64(imagePath) } },
        { type: "text", text: `Inspect this document for DeepFake or AI-generated face/photo anomalies. Check: 1) Facial texture artifacts 2) Eye/hair boundary blurring 3) Lighting inconsistencies 4) Background-face edge bleeding 5) Signs of GAN generation. Respond ONLY as JSON: { "score": 0-100, "confidence": 0-1, "flags": string[], "summary": string }` }
      ]
    }]
  });
  const block = response.content[0];
  const text = block?.type === "text" ? block.text : "{}";
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

export async function analyzeMetadata(imagePath: string, metaInfo: string): Promise<LayerResult> {
  const response = await client.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 600,
    messages: [{
      role: "user",
      content: [
        { type: "image", source: { type: "base64", media_type: "image/jpeg", data: toBase64(imagePath) } },
        { type: "text", text: `Analyze this Indian document for structural and metadata forgery. Metadata: ${metaInfo}. Check: 1) Official seal/stamp authenticity 2) Font consistency across sections 3) Aadhaar/PAN number format correctness 4) Layout vs official templates 5) Watermark presence 6) Date/signature placement. Respond ONLY as JSON: { "score": 0-100, "confidence": 0-1, "flags": string[], "summary": string }` }
      ]
    }]
  });
  const block = response.content[0];
  const text = block?.type === "text" ? block.text : "{}";
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}
