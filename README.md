# Building Gen AI

Local R&D platform for construction materials, AI Technologist, analytics, admin panel, and AI Improvement Agent.

## Run locally

Install Node.js LTS, then run:

```powershell
node server.js
```

Open:

```text
http://127.0.0.1:4173/
```

Admin panel:

```text
http://127.0.0.1:4173/admin
```

AI Technologist:

```text
http://127.0.0.1:4173/ai-technologist
```

## Environment

Copy `.env.example` to `.env` and set keys if cloud AI is needed:

```text
OPENAI_API_KEY=
GEMINI_API_KEY=
ADMIN_API_TOKEN=
```

Without API keys the app uses local fallback logic.

## Notes

- `data/` and `logs/` are local runtime folders and should not be pushed to GitHub.
- SQL migrations are in `migrations/`.
- The safe AI Improvement Agent uses admin approval, change proposals, versions, feature flags, staging, production, and rollback records.
