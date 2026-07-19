# JobPilot

JobPilot is a modular TypeScript application for AI-assisted job search and application workflows. It combines a local Ollama-backed LLM, Playwright browser automation, Prisma/PostgreSQL persistence, and a REST API for search and application orchestration.

## Features
- Modular agent architecture with tool-based execution
- Ollama integration with configurable model selection
- Playwright-based browser automation
- PostgreSQL persistence through Prisma
- Scheduling for daily job discovery and notifications
- REST API for chat, search, and application flows

## Quick start
1. Copy .env.example to .env and adjust values.
2. Start PostgreSQL and ensure the database exists.
3. Run `npm install`.
4. Run `npx prisma migrate dev --name init`.
5. Run `npm run dev`.

## Project structure
- src/agent
- src/llm
- src/tools
- src/browser
- src/jobs
- src/database
- src/scheduler
- src/api
- src/prompts
- src/types
- src/utils
