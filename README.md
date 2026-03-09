# 🏥 HealthChat — Frontend

> **Next.js health management interface for the chronic disease AI chatbot**  
> Next.js 15 · TypeScript · Tailwind CSS · Dark-first design

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup](#setup)
- [Environment Variables](#environment-variables)
- [Running Locally](#running-locally)
- [Pages](#pages)
- [API Client](#api-client)
- [Design System](#design-system)
- [Connecting to the Backend](#connecting-to-the-backend)

---

## Overview

HealthChat's frontend is a **Next.js 15 App Router** application with a dark-first, premium design. It communicates exclusively with the FastAPI backend — there is no mock data or local state used for health records. Every page fetches live data and persists changes through the REST API.

Key UX principles:
- **Chat-first:** Symptoms, medications, and appointments mentioned in chat are **automatically logged** — users never need to manually re-enter data
- **Instant feedback:** Loading states, error banners, and calendar sync notices on every action
- **Accessible:** Semantic HTML, keyboard navigable, colour-contrast compliant

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| API Client | Custom `lib/api.ts` (fetch-based, no extra dependencies) |
| State | React `useState` / `useEffect` (zero external state library) |
| Fonts | Inter (Google Fonts via `next/font`) |

---

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx              # Root layout — font, metadata, globals
│   ├── globals.css             # Tailwind base + custom CSS tokens
│   ├── page.tsx                # Landing page (feature grid)
│   ├── onboarding/page.tsx     # First-run profile setup
│   ├── chat/page.tsx           # AI chat interface
│   ├── medications/page.tsx    # Medication tracker (CRUD)
│   ├── appointments/page.tsx   # Appointment scheduler (+ Calendar sync)
│   ├── memory/page.tsx         # Health records / symptom log
│   ├── doctors/page.tsx        # Doctor directory
│   ├── profile/page.tsx        # User profile
│   └── settings/page.tsx       # App settings
├── components/
│   └── header.tsx              # Shared navigation header
├── lib/
│   ├── api.ts                  # Centralised API client
│   └── utils.ts                # cn() helper etc.
├── public/                     # Static assets
├── .env.local                  # Local environment variables
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json
```

---

## Setup

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm / yarn / pnpm
- The **backend** must be running at `http://localhost:8000`

### 1. Enter the frontend directory

```bash
cd /path/to/chronic_chatbot/frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
# Create .env.local (or edit the existing one)
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
```

### 4. Start the dev server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## Environment Variables

Create a `.env.local` file in the `frontend/` directory:

```env
# URL of the running backend (no trailing slash)
NEXT_PUBLIC_API_URL=http://localhost:8000
```

> The `NEXT_PUBLIC_` prefix makes the variable available in the browser.  
> If not set, all API calls default to `http://localhost:8000`.

---

## Running Locally

### Development server (hot-reload)

```bash
npm run dev
# → http://localhost:3000
```

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Pages

### `/` — Landing Page
Feature overview grid linking to all sections. All 6 feature cards link to distinct routes (no duplicate keys).

---

### `/onboarding` — Profile Setup
First-run wizard to configure:
- Patient name, age, conditions
- Primary doctor
- Emergency contacts

Data is persisted to `PUT /api/profile`.

---

### `/chat` — AI Chat
The core experience. Connects to `POST /chat`.

Features:
- Real-time streaming-style typing indicator while the backend processes
- Error banner if backend is unreachable (never crashes)
- Mention symptoms → automatically logged to health records
- Mention medications → automatically saved to medications list
- Say "Book appointment" → agent books Google Calendar event

> Backend processing takes 10–30 seconds per message (2–3 agent calls).

---

### `/medications` — Medication Tracker

| Action | API call |
|---|---|
| Load | `GET /api/medications` |
| Add | `POST /api/medications` |
| Delete | `DELETE /api/medications/{id}` |

Fields: name, dosage, frequency, start date, notes.

---

### `/appointments` — Appointment Scheduler

| Action | API call | Side effect |
|---|---|---|
| Load | `GET /api/appointments` | — |
| Schedule | `POST /api/appointments` | ➕ Creates Google Calendar event |
| Reschedule | `PATCH /api/appointments/{id}` | ✏️ Updates Calendar event |
| Cancel | `DELETE /api/appointments/{id}` | 🗑️ Removes Calendar event |

- Synced appointments show a **📅 Synced** badge
- Calendar sync result shown as a green/yellow banner after each action
- Reschedule button (✏️ pencil) opens a pre-filled edit form

---

### `/memory` — Health Records
Symptom log — manually or automatically populated from chat.

| Action | API call |
|---|---|
| Load | `GET /api/symptoms` |
| Log | `POST /api/symptoms` |
| Delete | `DELETE /api/symptoms/{id}` |

> Symptoms mentioned in chat are **automatically** written here — no manual re-entry needed.

---

### `/doctors` — Doctor Directory

| Action | API call |
|---|---|
| Load | `GET /api/doctors` |

Doctors are auto-created when appointments are booked. Search filtering built in.

---

### `/profile` — User Profile
Reads and updates key-value profile data via `GET/PUT /api/profile`.

---

### `/settings` — Settings
App preferences (theme, notifications, etc.).

---

## API Client

All backend communication goes through **`lib/api.ts`** — components never call `fetch()` directly.

### Base URL

```typescript
const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';
```

### Key exports

```typescript
// Chat
sendMessage(req: ChatRequest): Promise<ChatResponse>

// Medications
getMedications(): Promise<ApiMedication[]>
addMedication(med): Promise<ApiMedication>
deleteMedication(id: number): Promise<{deleted: number}>

// Appointments
getAppointments(): Promise<ApiAppointment[]>
addAppointment(appt): Promise<ApiAppointment>       // creates Calendar event
patchAppointment(id, update): Promise<ApiAppointment> // updates Calendar event
deleteAppointment(id: number): Promise<{deleted: number, calendarMessage?: string}>

// Symptoms
getSymptoms(): Promise<ApiSymptom[]>
logSymptom(s): Promise<ApiSymptom>
deleteSymptom(id: number): Promise<{deleted: number}>

// Doctors
getDoctors(): Promise<ApiDoctor[]>

// Profile
getProfile(): Promise<Record<string, string>>
updateProfile(data): Promise<{updated: string[]}>
```

### Error handling

`apiFetch()` throws a descriptive `Error` on non-2xx responses. Pages catch this and set an `error` state to display a banner — the app never crashes or shows a blank screen.

---

## Design System

### Colour tokens (CSS variables in `globals.css`)

| Token | Usage |
|---|---|
| `--background` | Page background |
| `--foreground` | Primary text |
| `--card` | Card/panel surface |
| `--primary` | Brand accent (teal/blue) |
| `--muted-foreground` | Secondary text |
| `--border` | Dividers and outlines |
| `--destructive` | Error/delete states |
| `--input` | Form field backgrounds |
| `--ring` | Focus outlines |

### Consistent component patterns

Every data page follows the same pattern:

```
1. useState for [items, showForm, loading, error]
2. useEffect → GET endpoint on mount
3. Form → POST endpoint
4. Delete button → DELETE endpoint
5. Error banner (red) + success/info notices (green/yellow)
6. Refresh button with spinning icon while fetching
```

---

## Connecting to the Backend

The frontend requires the backend to be running. Start order:

### Terminal 1 — Backend

```bash
cd chronic_chatbot/backend
source venv/bin/activate
uvicorn chronic_chatbot.main:app --host 0.0.0.0 --port 8000 --reload
```

Wait for:
```
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Terminal 2 — Frontend

```bash
cd chronic_chatbot/frontend
npm run dev
```

### Verify connection

The chat page shows an error banner if the backend is unreachable. You can also check:

```bash
curl http://localhost:8000/health
# → {"status": "ok", "service": "chronic_chatbot"}
```

---

## Common Issues

| Problem | Solution |
|---|---|
| `API /chat → 500` | Backend has an agent error; check backend terminal logs |
| Chat shows "trouble connecting" | Backend not running or wrong `NEXT_PUBLIC_API_URL` |
| Appointments don't show "📅 Synced" | Google Calendar not configured in backend |
| Page loads but data is empty | Backend running but DB is fresh — add data via forms or chat |
| `Duplicate key` warning in console | Should be fixed — keys use `feature.title` not `feature.href` |
| Turbopack `@theme` CSS warning | Known Tailwind CSS v4 / Turbopack compatibility note; non-breaking |
