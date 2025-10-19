
# Mijn-Fulfilment.nl — Volledige Repo (Frontend + Backend + Infra)

Deze repo bevat:
- `apps/frontend` (Next.js, HTTPS redirect, favicon, metadata)
- `apps/api` (FastAPI)
- `infra/docker` (Dockerfiles voor Render)
- `infra/render/render.yaml` (Blueprint Deploy)

## Deploy (Render)
1. Push deze map naar GitHub.
2. In Render: **New + → Blueprint Deploy** en selecteer je repo.
3. Zet env var voor de frontend: `NEXT_PUBLIC_API_BASE=https://woestegrond-api.onrender.com`
4. Deploy.

## Custom Domains
Voeg in **woestegrond-frontend → Settings → Custom Domains** toe:
- `mijn-fulfilment.nl`
- `www.mijn-fulfilment.nl`

(Optioneel) API domein: `api.mijn-fulfilment.nl` → bij `woestegrond-api`.
