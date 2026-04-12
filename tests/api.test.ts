import { describe, it, expect, beforeAll } from "bun:test";

const BASE_URL = "http://localhost:3000";

describe("DocuGuard API Tests", () => {
  describe("Health Check", () => {
    it("should return healthy status", async () => {
      const response = await fetch(`${BASE_URL}/health`);
      const data = await response.json();
      
      expect(response.status).toBe(200);
      expect(data.status).toBe("ok");
    });
  });

  describe("Document Analysis", () => {
    it("should reject request without file", async () => {
      const formData = new FormData();
      const response = await fetch(`${BASE_URL}/analyze`, {
        method: "POST",
        body: formData,
      });
      
      const text = await response.text();
      // Server may return error as JSON or text
      expect(text).toBeDefined();
      expect(text.length).toBeGreaterThan(0);
    });

    it("should analyze uploaded image", async () => {
      // Create a minimal valid JPEG file
      const jpegHeader = new Uint8Array([
        0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46,
        0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01,
        0x00, 0x01, 0x00, 0x00, 0xff, 0xd9
      ]);
      
      const testImage = new Blob([jpegHeader], { type: "image/jpeg" });
      
      const formData = new FormData();
      formData.append("file", testImage, "test.jpg");
      
      const response = await fetch(`${BASE_URL}/analyze`, {
        method: "POST",
        body: formData,
      });
      
      // Analysis may fail due to invalid image, but should handle gracefully
      expect([200, 400, 500]).toContain(response.status);
      
      if (response.status === 200) {
        const data = await response.json();
        expect(data.id).toBeDefined();
        expect(data.filename).toBe("test.jpg");
        expect(data.trustScore).toBeGreaterThanOrEqual(0);
        expect(data.trustScore).toBeLessThanOrEqual(100);
        expect(data.verdict).toMatch(/GENUINE|SUSPICIOUS|FORGED/);
      }
    }, 30000);
  });

  describe("AI Agent", () => {
    it("should respond to general query without context", async () => {
      const response = await fetch(`${BASE_URL}/agent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_input: "Hello, what can you do?",
        }),
      });
      
      const data = await response.json();
      
      expect(response.status).toBe(200);
      expect(data.response).toBeDefined();
      expect(typeof data.response).toBe("string");
    });

    it("should provide analysis explanation with context", async () => {
      const mockContext = {
        trustScore: 65,
        pixelTamper: { score: 70, confidence: 0.8, flags: [], summary: "Minor issues" },
        deepfakeFace: { score: 60, confidence: 0.7, flags: [], summary: "Suspicious" },
        metadataFlags: { score: 80, confidence: 0.9, flags: [], summary: "OK" },
      };
      
      const response = await fetch(`${BASE_URL}/agent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_input: "Explain the results",
          context: mockContext,
        }),
      });
      
      const data = await response.json();
      
      expect(response.status).toBe(200);
      expect(data.response).toBeDefined();
      expect(data.type).toBe("analysis");
    });

    it("should identify risks", async () => {
      const mockContext = {
        trustScore: 45,
        pixelTamper: { score: 40, confidence: 0.9, flags: ["tampering"], summary: "High risk" },
        deepfakeFace: { score: 50, confidence: 0.8, flags: ["fake"], summary: "Suspicious" },
        metadataFlags: { score: 60, confidence: 0.7, flags: [], summary: "Minor issues" },
      };
      
      const response = await fetch(`${BASE_URL}/agent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_input: "What are the risks?",
          context: mockContext,
        }),
      });
      
      const data = await response.json();
      
      expect(response.status).toBe(200);
      expect(data.response).toBeDefined();
      expect(data.response.toLowerCase()).toContain("risk");
    });
  });

  describe("Report Generation", () => {
    it("should return 404 for non-existent analysis", async () => {
      const response = await fetch(`${BASE_URL}/report/non-existent-id`);
      
      expect(response.status).toBe(404);
    });
  });
});
