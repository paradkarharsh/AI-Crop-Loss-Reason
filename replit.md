# FarmerFriend AI - Plant Disease Detection

## Overview

A complete, production-ready Plant Disease Detection web application powered by AI. Users upload photos of plant leaves and instantly receive disease identification, confidence scores, symptom descriptions, and remedy suggestions. Supports 38+ plant disease categories across 14 crop types.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/plant-disease-app)
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **AI**: OpenAI GPT vision model via Replit AI Integrations (no API key required)
- **File uploads**: Multer (multipart/form-data)
- **Frontend libraries**: React Dropzone, Framer Motion, Lucide React, Zustand, date-fns

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/              # Express API server (port 8080)
│   │   └── src/routes/
│   │       ├── health.ts        # GET /api/healthz
│   │       └── disease.ts      # POST /api/disease/detect, GET /api/disease/history
│   └── plant-disease-app/       # React frontend (previewPath: /)
│       └── src/
│           ├── pages/
│           │   ├── Home.tsx     # Landing page
│           │   ├── Detect.tsx   # Image upload page
│           │   ├── Result.tsx   # Detection results page
│           │   └── History.tsx  # Detection history page
│           ├── hooks/
│           │   └── use-disease.ts  # API mutation/query hooks
│           └── components/
│               └── layout/     # Navbar, Layout
├── lib/
│   ├── api-spec/               # OpenAPI spec + Orval codegen config
│   ├── api-client-react/       # Generated React Query hooks
│   ├── api-zod/                # Generated Zod schemas
│   ├── db/                     # Drizzle ORM schema + DB connection
│   └── integrations-openai-ai-server/ # OpenAI client for AI vision analysis
```

## Key Features

- Replit Auth login gate (OIDC) with welcome screen and user menu
- Drag-and-drop image upload with preview
- Live camera capture (`getUserMedia`) plus mobile camera fallback (`capture="environment"`)
- AI vision analysis using GPT model to identify 38+ plant diseases
- Confidence score percentage bar
- Disease description, symptoms list, and remedy cards
- Detection history stored in PostgreSQL
- Fully responsive design with green agricultural theme

## API Endpoints

- `GET /api/healthz` - Health check
- `GET /api/auth/user` - Current authenticated user
- `GET /api/login` / `GET /api/callback` / `GET /api/logout` - Replit OIDC flow
- `POST /api/disease/detect` - Upload plant leaf image for AI analysis
- `GET /api/disease/history` - Retrieve past detections
- `GET /api/disease/image/:id` - Serve uploaded plant images

## Database Schema

- `detections` table: stores disease name, crop type, confidence, symptoms, remedies, image data, timestamp
- `users` + `sessions` tables (Replit Auth): user profile and OIDC session storage

## Running the Project

```bash
pnpm install
# Start API server
pnpm --filter @workspace/api-server run dev
# Start frontend
pnpm --filter @workspace/plant-disease-app run dev
```

## Codegen

```bash
pnpm --filter @workspace/api-spec run codegen
```

## Database Push

```bash
pnpm --filter @workspace/db run push
```
