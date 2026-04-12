import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import type { AnalysisResult } from "../types";

export function generateReport(result: AnalysisResult): Promise<string> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const reportsDir = "./reports";
    
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    const reportPath = path.join(reportsDir, `${result.id}.pdf`);
    const stream = fs.createWriteStream(reportPath);

    doc.pipe(stream);

    // Header
    doc.fontSize(20).font('Helvetica-Bold').text("Forensic Audit Report", { align: "center" });
    doc.moveDown();
    doc.fontSize(12).font('Helvetica').text(`Document ID: ${result.id}`);
    doc.text(`Filename: ${result.filename}`);
    doc.text(`Analyzed At: ${new Date(result.analyzedAt).toLocaleString()}`);
    doc.moveDown();

    // Verdict and Score
    const color = result.trustScore >= 75 ? "#16a34a" : result.trustScore >= 45 ? "#ea580c" : "#dc2626";
    doc.fontSize(16).fillColor(color).text(`Verdict: ${result.verdict} (Score: ${result.trustScore}/100)`, { align: "center" });
    doc.fillColor("black");
    doc.moveDown(2);

    // Layers
    const printLayer = (title: string, layer: any) => {
      doc.fontSize(14).font('Helvetica-Bold').text(title);
      doc.fontSize(12).font('Helvetica');
      doc.text(`Score: ${layer.score}/100`);
      doc.text(`Summary: ${layer.summary || "No summary provided."}`);
      if (layer.flags && layer.flags.length > 0) {
        doc.text("Flags detected:");
        layer.flags.forEach((f: string) => doc.text(` • ${f}`, { indent: 20 }));
      }
      doc.moveDown();
    };

    printLayer("1. Pixel Tampering Analysis", result.pixelTamper);
    printLayer("2. DeepFake Face Analysis", result.deepfakeFace);
    printLayer("3. Metadata Forensics", result.metadataFlags);

    doc.end();

    stream.on("finish", () => resolve(reportPath));
    stream.on("error", reject);
  });
}
