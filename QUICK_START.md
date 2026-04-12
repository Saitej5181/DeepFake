# 🚀 Quick Start - DocuGuard

## ⚡ Setup (30 seconds)

```bash
cd deepfake-detector
bun install
bun run build
bun run dev
```

Open: **http://localhost:3000**

---

## 🎬 Demo Flow (2 Minutes)

### 1. Upload Document (15s)
- Drag & drop or click to browse
- Supports PDF, JPG, PNG

### 2. Watch Analysis (20s)
- See progress steps
- Wait for completion

### 3. View Results (30s)
- Trust score with color coding
- Visual heatmap with highlighted regions
- Detailed findings

### 4. Use AI Chat (30s) ⭐
- Click blue chat button (bottom-right)
- Try quick actions:
  - 📊 **Explain** - Get detailed breakdown
  - ⚠️ **Risks** - See all threats
  - 💡 **Next Steps** - Get recommendations
- Or ask questions naturally

### 5. Close (10s)
> "Production-ready medical document verification with AI assistance"

---

## 💬 AI Chat Examples

**"Explain the results"**  
→ Detailed breakdown of trust score and findings

**"What are the main risks?"**  
→ List of detected anomalies and threats

**"What should I do next?"**  
→ Actionable recommendations based on risk level

**"Is this document fake?"**  
→ Assessment with confidence level

---

## 🎯 Key Features

✅ Document analysis (pixel, deepfake, metadata)  
✅ Visual detection with highlighted regions  
✅ Animated trust score  
✅ AI chat assistant (context-aware)  
✅ Professional UI  
✅ Instant responses  

---

## 🔧 Configuration

### Environment Variables
Create `.env` file:
```
ANTHROPIC_API_KEY=your_key_here
```

### Build Commands
```bash
bun run build    # Build frontend
bun run dev      # Start server
```

---

## 🚨 Troubleshooting

**Server won't start?**
```bash
bun install
bun run build
bun run dev
```

**Port already in use?**
- Change port in `src/server.ts`

**Chat not responding?**
- Check server is running
- Responses are instant (local logic)

---

## 📚 Documentation

- `README.md` - Project overview
- `DEMO_SCRIPT.md` - Detailed demo guide
- `AI_AGENT_GUIDE.md` - AI chat features
- `SECURITY_CLEANUP.md` - Security details
- `READY_FOR_GITHUB.md` - Push checklist

---

## ✅ Status

**Server:** http://localhost:3000  
**Agent:** /agent endpoint  
**UI:** Professional & clean  
**Security:** All secrets removed  
**Ready:** ✅ Demo & GitHub  

---

**You're ready to win!** 🏆
