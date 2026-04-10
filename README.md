# 🛡️ DocuGuard — Document Fraud Detection Portal

A multi-layered AI-powered document fraud detection system for Aadhaar cards, medical certificates, lab reports, and other official Indian documents.

Built for **CodeQuest 2026** — powered by Claude AI Vision API.

---

## 🔍 How It Works

A sophisticated forger might fool one detection layer — but fooling **all three simultaneously** is nearly impossible.

| Layer | What it catches | Who it stops |
|-------|----------------|--------------|
| **Pixel Tampering** | JPEG artifact inconsistencies, cloning, splicing | The Photoshop forger |
| **DeepFake Face Scan** | GAN artifacts, facial boundary blurring, AI-generated photos | The AI face-swap attacker |
| **Metadata Forensics** | Format violations, template mismatches, hidden data trails | Document-from-scratch builders |

The final **Trust Score** is a weighted combination of all three layers — making it far more robust than single-layer tools.

---

## 🚀 Tech Stack

- **Backend**: [Bun.js](https://bun.sh) + [Elysia.js](https://elysiajs.com)
- **AI**: [Claude Sonnet](https://www.anthropic.com/) Vision API (multi-modal document analysis)
- **Frontend**: React + TypeScript + Tailwind CSS + Framer Motion
- **Database**: SQLite (via `bun:sqlite`)

---

## 📦 Prerequisites

Make sure you have the following installed:

- [Bun](https://bun.sh) `v1.3+` → [Install Guide](https://bun.sh/docs/installation)
- An **Anthropic API key** → [Get one here](https://console.anthropic.com/)

---

## 🛠️ How to Clone & Run

### 1. Clone the Repository

```bash
git clone https://github.com/Saitej5181/DeepFake.git
cd DeepFake
```

### 2. Install Dependencies

```bash
bun install
```

### 3. Configure Environment Variables

Copy the example env file and add your API key:

```bash
cp .env.example .env
```

Then open `.env` and replace the placeholder:

```env
ANTHROPIC_API_KEY=your_real_anthropic_api_key_here
```

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

### 4. Build the Frontend

```bash
bun run build.ts
```

### 5. Start the Server

```bash
bun run index.ts
```

### 6. Open the App

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
deepfake-detector/
├── src/
│   ├── server.ts            # Elysia server entry point
│   ├── routes/
│   │   ├── analyze.ts       # POST /analyze — runs all 3 detection layers
│   │   └── report.ts        # GET /report/:id — fetch saved audit report
│   ├── services/
│   │   ├── claude.ts        # Claude Vision API calls (3 layers)
│   │   ├── parser.ts        # PDF/image normalizer
│   │   ├── scorer.ts        # Weighted trust score calculator
│   │   └── reporter.ts      # Audit report generator
│   ├── db/
│   │   └── database.ts      # SQLite result storage
│   └── types.ts             # Shared TypeScript types
├── frontend/
│   ├── App.tsx              # Main React application
│   ├── index.html           # HTML entry point
│   ├── index.css            # Global styles
│   ├── main.tsx             # React DOM root
│   └── components/
│       ├── Upload.tsx       # Drag-and-drop document uploader
│       ├── TrustScore.tsx   # Animated trust score ring + layer bars
│       ├── Heatmap.tsx      # Side-by-side document tampering heatmap
│       └── Report.tsx       # Downloadable PDF audit report
├── uploads/                 # Uploaded files (gitignored)
├── public/                  # Built frontend assets
├── .env                     # API keys (gitignored — never commit)
├── .env.example             # Template for environment variables
├── build.ts                 # Frontend build script
├── bun.lock                 # Bun lockfile
└── package.json
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/analyze` | Upload a document for fraud analysis |
| `GET` | `/report/:id` | Retrieve a saved analysis result |
| `GET` | `/health` | Health check |

### Example Request

```bash
curl -X POST http://localhost:3000/analyze \
  -F "file=@my_aadhaar.jpg"
```

### Example Response

```json
{
  "id": "uuid",
  "filename": "my_aadhaar.jpg",
  "trustScore": 82,
  "verdict": "Likely Genuine",
  "pixelTamper": { "score": 88, "confidence": 0.91, "flags": [], "summary": "..." },
  "deepfakeFace": { "score": 76, "confidence": 0.85, "flags": ["..."], "summary": "..." },
  "metadataFlags": { "score": 94, "confidence": 0.95, "flags": [], "summary": "..." },
  "suspiciousRegions": [],
  "analyzedAt": "2026-04-10T14:30:00.000Z"
}
```

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

---

## 📄 License

MIT
