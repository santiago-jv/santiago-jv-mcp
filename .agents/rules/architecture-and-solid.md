# Architecture & SOLID Rules (`santiago-jv-mcp`)

1. **Hexagonal edge structure**:
   - `src/domain/enums.ts`: Canonical domain enums & scoring thresholds (`WORK_MODALITY`, `VERDICT_TIER`, `SCORE_THRESHOLDS`).
   - `src/domain/vacancy-matcher.ts`: Pure deterministic vacancy scoring engine (no I/O or HTTP coupling).
   - `src/mcp/`: MCP server registration (`create-server.ts`), Streamable HTTP handler (`handler.ts`), and edge middleware.
   - `src/data/`: Bilingual profile, docs content, and remote-config fetcher.
   - `src/security/guardrails.ts`: Size limits, CORS, security headers, and rate limiting.
   - `src/ui/`: Zero-framework HTML renderers for `/` and `/docs`.
2. **Protocol & schema parity**:
   - Register Zod enum fields using tuples from `src/domain/enums.ts` (`z.enum(WORK_MODALITY_VALUES)`).
   - Keep `PUBLIC_TOOL_CATALOG` aligned with registered MCP tools.
