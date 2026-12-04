---
title: "Never Broke Architecture"
description: Production benchmark: an autonomous coding agent built Guild RPG, a live multi-tenant subscription AI SaaS, on asasvirtuais across 240 commits, 19 tables, and 5 full-codebase refactors with zero architecture breaks.
order: 12
section: Company
---

# Never Broke Architecture

An autonomous coding agent built **[Guild RPG](https://guildrpg.vercel.app)**—a live, multi-tenant, subscription-based AI SaaS—entirely on `asasvirtuais` from a written product specification. Prompted largely from a phone through Claude Code, with zero lines edited by hand, the repository scaled continuously without a single architectural regression.

| Engineering Metric | Production Telemetry |
|---|---|
| Active build time | ~10 working days |
| Commits authored by the coding agent | **240** |
| Relational domain tables | **19** |
| Schema-modifying commits | **50** |
| Authorization & role-rule commits | **48** |
| Full-codebase architectural refactors | **5** (each completed in a day or less) |
| Architectural regressions / rewrites | **0** |

Guild RPG is a multiplayer play-by-post tabletop platform featuring AI-illustrated encounters, five guild permission tiers, subscription billing, and an autonomous AI game master.

## Failure modes eliminated by the architecture

- **Zero manual type cascading:** Schema changes propagated automatically through Zod contracts to forms, hooks, and table providers.
- **Zero ad-hoc database endpoints:** Every single-table read and write passed through the five-method Interface in `app/actions.ts`.
- **Zero scattered permission checks:** All 48 authorization updates stayed confined to each domain model's `packages/{model}/middleware.ts`.
- **Zero client cache drift:** Components subscribed to the reactive table index—with no local `useState` row copies or manual query-key invalidation.

**Read the complete engineering breakdown:**
[asasvirtuais.com/never-broke-architecture](https://asasvirtuais.com/never-broke-architecture)

Evaluating `asasvirtuais` against other React & full-stack architectures? See the [side-by-side stack comparison](./comparison.md) or read [asasvirtuais vs everything](https://dev.to/asasvirtuais/asasvirtuais-vs-everything-4h0o).
