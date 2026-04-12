# MedVerify AI - Backend

Backend API server for MedVerify AI medical document fraud detection system.

## Features

- Document analysis (deepfake detection, pixel tampering, metadata verification)
- AI Agent powered by Supervity AI
- PDF report generation
- SQLite database for results storage

## Tech Stack

- **Runtime**: Bun
- **Framework**: Elysia
- **AI**: Anthropic Claude API + Supervity AI
- **Image Processing**: Sharp
- **Database**: SQLite

## Setup

1. Install dependencies:
```bash
bun install
```

2. Configure environment variables in `.env`:
```env
ANTHROPIC_API_KEY=your_claude_api_key
SUPERVITY_TOKEN=your_supervity_token
SUPERVITY_WORKFLOW_ID=019d8044-3169-7000-9398-bb49cfac68b3
```

3. Start the server:
```bash
bun run dev
```

Server runs on `http://localhost:3000`

## API Endpoints

- `POST /analyze` - Analyze uploaded document
- `POST /agent` - AI chat assistant
- `GET /report/:id` - Generate PDF report
- `GET /health` - Health check

## Project Structure

```
backend/
├── src/
│   ├── db/          # Database setup
│   ├── routes/      # API routes
│   ├── services/    # Business logic
│   └── server.ts    # Main server
├── uploads/         # Uploaded files
├── index.ts         # Entry point
└── .env            # Environment variables
```
