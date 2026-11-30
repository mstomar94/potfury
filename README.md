# PotFury

A map-based app for reporting potholes and tracking their status. Select a location, submit a severity rating and optional photo, and view reports on an interactive map.

## Features

- Interactive Leaflet map with OpenStreetMap tiles.
- Location selection by clicking the map or using browser geolocation.
- Five severity levels, from “Slight Bump” to “Extremely Rough.”
- One optional photo per report, resized in the browser to fit within 512 × 512 pixels.
- Severity markers and report details, including photo, timestamp, and confirmation count.
- “+1” confirmations for existing reports.
- Mark reports fixed or reopen them.
- MongoDB persistence through Next.js API routes.

## Stack

- Next.js 15.5.3 and React 19
- TypeScript
- Leaflet and React Leaflet
- Material UI and Tailwind CSS
- MongoDB Node.js driver

## Local setup

### Prerequisites

- Node.js and npm compatible with Next.js 15.5.3. The repository does not pin a Node.js version.
- A reachable MongoDB instance, either local or hosted.

### Install

```bash
git clone https://github.com/mstomar94/potfury.git
cd potfury
npm ci
```

### Configure MongoDB

Create `.env.local` in the project root:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017
```

For a hosted database, replace the example with its connection string.

The application explicitly uses the `potfury` database and `potholes` collection. A database name in the URI does not override the database selected by the code.

Keep database credentials server-side. `.env.local` is ignored by Git.

### Start development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Usage

1. Click the map to select a location, or use the location button to recenter on your position.
2. Select **+** to open the reporting form.
3. Choose a severity rating and optionally attach a photo.
4. Submit the report.
5. Select an existing marker to inspect its details, add a **+1** confirmation, mark it fixed, or reopen it.

Reload the page if a newly submitted report does not appear immediately.

## Configuration

| Setting | Location | Behavior |
|---|---|---|
| `MONGODB_URI` | `.env.local` or hosting environment | Required server-side MongoDB connection string |
| Database and collection | `src/lib/mongodb.ts` and API handlers | Fixed to `potfury` and `potholes` |
| Initial location | `src/app/page.tsx` | Defaults to `[28.5355, 77.391]` |
| Map tiles and zoom | `src/components/Map.tsx` | OpenStreetMap tiles; initial zoom is `13` |
| Photo dimensions | `src/components/ReportPotholeForm.tsx` | Resizes images to fit within 512 × 512 pixels |

Map tiles load from OpenStreetMap without an application API key. Browser geolocation requires permission and a secure context, such as HTTPS or localhost.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start development with Turbopack |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build with Turbopack |
| `npm start` | Serve the production build |

To run a production build locally:

```bash
npm run build
npm start
```

Provide `MONGODB_URI` in the environment used to build and run the application. Deployment requires a server runtime for the Next.js API routes and network access to MongoDB; a static-only host is insufficient.

## Project structure

```text
src/
├── app/
│   ├── api/potholes/      # List, create, update, and confirm reports
│   ├── layout.tsx        # App shell and shared error provider
│   └── page.tsx          # Map page and reporting controls
├── components/           # Map, markers, details, and report form
├── context/              # Shared error alerts
├── lib/mongodb.ts        # Database connection
└── types/                # Shared TypeScript types
```

## Implementation notes

- Reports are fetched when the map mounts; there is no polling or real-time subscription.
- Photos are stored as Base64 data in MongoDB.
- The UI remembers confirmations in browser local storage. This does not enforce one vote per person on the server.
- The current API handlers do not implement authentication or role-based permissions for creating reports, confirming them, or changing their fixed status.
- No automated test command is currently defined.
