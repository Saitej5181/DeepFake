import sharp from "sharp";
import { fromPath } from "pdf2pic";
import path from "path";

export async function parseDocument(filePath: string): Promise<{ imagePath: string; metaInfo: string; }> {
  const ext = path.extname(filePath).toLowerCase();
  let imagePath = filePath;

  if (ext === ".pdf") {
    const convert = fromPath(filePath, {
      density: 150, saveFilename: "page", savePath: "./uploads",
      format: "jpeg", width: 1200, height: 1600
    });
    const result = await convert(1, { responseType: "image" });
    imagePath = result.path!;
  }

  const normalized = imagePath.replace(/\.\w+$/, "_norm.jpg");
  await sharp(imagePath).jpeg({ quality: 90 }).toFile(normalized);

  const meta = await sharp(normalized).metadata();
  const metaInfo = JSON.stringify({
    format: meta.format, width: meta.width, height: meta.height,
    hasExif: !!meta.exif, colorSpace: meta.space
  });

  return { imagePath: normalized, metaInfo };
}
