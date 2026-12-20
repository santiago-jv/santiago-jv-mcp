# MCP Server (`santiago-jv-mcp`) — Gemini Context

This repository is the public Model Context Protocol (MCP) server deployed on Cloudflare Workers (`https://mcp.santiago-jv.tech`). Read [AGENTS.md](./AGENTS.md) as the canonical UI & Edge handbook.

@AGENTS.md

## Quick Rules for Gemini

1. **Single source of truth for enums**: Use `WORK_MODALITY`, `WORK_MODALITY_VALUES`, `VERDICT_TIER`, `VERDICT_TIER_VALUES`, and `SCORE_THRESHOLDS` from `src/domain/enums.ts`. Never scatter raw modality/verdict strings (enforced by `test/domain-enums.test.ts`).
2. **Edge architecture & UI**:
   - Keep `src/ui/gateway-page.ts` (`/`) and `src/ui/docs-page.ts` (`/docs`) zero-framework, CSP-safe, and bilingual (`en`/`es`).
   - Route dynamic ecosystem links through `src/data/remote-config.ts`.
   - Zero AI em-dash (`—`) artifacts in `src/data/profile.ts` and `src/data/docs-content.ts`.
3. **Security guardrails**: Preserve payload size ceiling (`32 KB`), per-IP rate limiting (`429`), security headers, and CORS handling in `src/security/guardrails.ts` and `src/mcp/edge-middleware.ts`.
4. **Mandatory verification before finishing any code change**:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
5. **Git signing & releases**: Always use `git commit -S` and `git tag -s`; never use `--no-gpg-sign`.

## Modular Rules & Runbooks

- [.agents/rules/architecture-and-solid.md](./.agents/rules/architecture-and-solid.md)
- [.agents/rules/git-signing-and-release.md](./.agents/rules/git-signing-and-release.md)
- [docs/RUNBOOKS.md](./docs/RUNBOOKS.md)
- CI Workflows: [.github/workflows/deploy.yml](./.github/workflows/deploy.yml), [.github/workflows/release.yml](./.github/workflows/release.yml)
