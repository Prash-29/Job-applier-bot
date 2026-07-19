# Setup Guide

## Prerequisites
- Node.js 22+
- PostgreSQL 16+
- Optional: Ollama with a local model such as qwen3, mistral, or llama3

## Installation
1. Copy .env.example to .env and adjust the values.
2. Create a PostgreSQL database named jobpilot.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma client and run migrations:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
5. Start the app:
   ```bash
   npm run dev
   ```

## Docker
```bash
docker compose up --build
```

## Notes
- The current implementation uses the configured Ollama model from the environment.
- The browser automation tool is implemented using Playwright and can be extended for real application workflows.
- The application workflow pauses for confirmation before submission; no submission occurs automatically.
