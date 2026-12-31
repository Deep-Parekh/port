# deepnparekh.com

Source for my portfolio, live at [deepnparekh.com](https://deepnparekh.com).

Built with Next.js (App Router), React, TypeScript and CSS Modules. Hosted on Vercel.

## What's here

- **Two themes:** a code-editor look in dark mode and a soccer-pitch look in light mode. The saved theme is applied before first paint, so it doesn't flash.
- **Health Agent console** (`/health-agent`): a chat UI for my [multi-agent health assistant](https://github.com/Deep-Parekh/health_agent) that shows the route and tool calls behind each reply. The backend is currently offline, so the page isn't linked from the nav.
- **Agent proxy** (`app/api/chat/route.ts`): keeps the backend URL and API key on the server.
- **Scheduling** (`/schedule`): Cal.com booking.

## Run locally

```bash
npm ci
npm run dev
```

The site runs at http://localhost:3000. To use the Health Agent console, set these in `.env.local`:

| Variable | Purpose |
| --- | --- |
| `AGENT_API_URL` | Base URL of the Health Agent API |
| `AGENT_API_SECRET` | Shared secret, sent as `X-API-Key` |

## Checks

```bash
npm run lint
npm run build
```
