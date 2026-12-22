# Daily Stock Analysis — Web

English-only web clients: legacy Vite app under `apps/dsa-web/` and the Next.js shell in `next-app/`. Pin API contracts via `contract-version.txt`.

```bash
cd next-app && npm ci && npm run dev
```

Set `NEXT_PUBLIC_API_BASE_URL` to the Django gateway (default `http://127.0.0.1:8001`).

MIT — see [LICENSE](LICENSE).