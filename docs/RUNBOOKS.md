# MCP Server (`santiago-jv-mcp`) — Operational Runbooks

## 1. Local Setup & Quality Gate

```bash
npm ci
npm run dev          # http://localhost:4322
npm run typecheck    # astro sync && tsc --noEmit && astro check
npm test             # tsx --test test/*.test.ts
npm run build        # Cloudflare Worker build
```

## 2. Deploy & Verify (Cloudflare Workers)

`.github/workflows/deploy.yml` deploys automatically on push to `main`. Manual deploy:

```bash
npm run deploy       # npm run build && wrangler deploy
curl -fsS https://mcp.santiago-jv.tech/health
curl -fsSI https://mcp.santiago-jv.tech/docs
```

## 3. Signed Commit Workflow

```bash
git status -s
git add <explicit-paths>
git commit -S -m "refactor(domain): extract typed MCP enums"
git log -1 --show-signature
git push origin main
```

## 4. Troubleshooting

- **Domain enum test failure**: Replace raw `'remote'` / `'STRONG_FIT'` checks with constants from `src/domain/enums.ts`.
- **Rate limit / payload failures**: Inspect `src/security/guardrails.ts` (32 KB body ceiling).
