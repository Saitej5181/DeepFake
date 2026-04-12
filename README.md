# 🏥 DocuGuard - Medical Document Verification System

AI-powered platform for detecting forged medical documents and deepfakes in healthcare settings.

## 🎯 Overview

DocuGuard helps healthcare professionals verify the authenticity of medical documents using advanced AI analysis. The system detects pixel-level tampering, deepfake faces, and metadata inconsistencies to prevent fraud.

## ✨ Features

- **Document Analysis** - Multi-layer forensic analysis
  - Pixel tampering detection
  - DeepFake face detection
  - Metadata integrity verification
  
- **Visual Detection** - Highlighted suspicious regions with heatmap overlay

- **Trust Score** - Color-coded authenticity score (0-100%)

- **AI Assistant** - Context-aware chat for explaining results and providing recommendations

- **Professional UI** - Clean, hospital-grade interface

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh) runtime
- Anthropic API key (for document analysis)

### Installation

```bash
# Clone repository
git clone <your-repo-url>
cd deepfake-detector

# Install dependencies
bun install

# Configure environment
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env

# Build and run
bun run build
bun run dev
```

Open http://localhost:3000

## 🛠️ Tech Stack

**Frontend**
- React 19 + TypeScript
- Framer Motion (animations)
- Tailwind CSS (styling)

**Backend**
- Bun (runtime)
- Elysia (framework)
- Claude API (document analysis)

**AI Agent**
- Local rule-based logic
- Context-aware responses
- Instant recommendations

## 📖 Usage

1. **Upload Document** - Drag & drop or browse for PDF/image
2. **Wait for Analysis** - AI processes the document
3. **Review Results** - Check trust score and findings
4. **Use AI Chat** - Ask questions or get recommendations

## 🤖 AI Assistant

The built-in AI assistant provides:
- Detailed explanations of analysis results
- Risk assessment and threat identification
- Actionable recommendations based on findings
- Context-aware responses

**Quick Actions:**
- 📊 Explain Results
- ⚠️ Show Risks
- 💡 Next Steps

## 🔒 Security

- Environment variables for API keys
- No hardcoded secrets
- Proper `.gitignore` configuration
- Local AI agent (no external dependencies)

## 📁 Project Structure

```
deepfake-detector/
├── frontend/           # React UI
│   ├── components/    # UI components
│   └── App.tsx        # Main application
├── src/               # Backend
│   ├── routes/       # API endpoints
│   ├── services/     # Business logic
│   └── db/           # Database
├── .env              # Environment variables (not in git)
└── package.json      # Dependencies
```

## 🎬 Demo

See `DEMO_SCRIPT.md` for detailed demo instructions.

## 📚 Documentation

- `QUICK_START.md` - Fast setup guide
- `DEMO_SCRIPT.md` - Demo presentation guide
- `AI_AGENT_GUIDE.md` - AI chat documentation
- `SECURITY_CLEANUP.md` - Security details

## 🤝 Contributing

This is a hackathon project. For production use, additional testing and validation would be required.

## 📄 License

MIT License - See LICENSE file for details

## 🏆 Built For

Healthcare fraud prevention and medical document verification.

---

**Status:** Production-ready prototype  
**Demo:** Ready for presentation  
**Security:** All secrets removed  
