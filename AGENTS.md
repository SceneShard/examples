# Agent & Repository Conventions (`SceneShard/examples`)

This document captures repository-wide conventions for contributors and coding agents working in `SceneShard/examples`.

## Public Commit & Pull Request Hygiene

- Keep commit messages, branch names, and pull request descriptions self-contained and understandable to public contributors.
- Never include private issue-tracker identifiers, internal ticket prefixes, or private workspace URLs in public commits, PR titles, PR descriptions, or code comments.
- Never copy proprietary SceneShard Cloud infrastructure or internal runtime code into `SceneShard/examples`; showcase projects should consume SceneShard exclusively through public developer interfaces (`sceneshard` CLI, `addons/sceneshard/`, and `@sceneshard/protocol`).
- Use each contributor's own Git author identity (prefer `@users.noreply.github.com` addresses if you want email privacy in public Git history).

## Licensing & Trademark Hygiene

- All code and template assets in `SceneShard/examples` are dual-licensed `MIT OR Apache-2.0` (at the user's option), under `Copyright (c) 2026 Andrew Parker`.
- Keep root `LICENSE-MIT` and `LICENSE-APACHE` intact and identical to [`SceneShard/sceneshard`](https://github.com/SceneShard/sceneshard).
- Only commit clean-room or explicitly `MIT OR Apache-2.0` / `CC0-1.0`-compatible sample assets.
- Respect Godot Foundation trademark guidelines: never include "Godot" in a primary product brand name; describe templates as _"Sample projects and reference integrations for SceneShard — edge hosting, streamed assets, and serverless multiplayer for Godot."_

## Verification Before Pushing

Run the full verification suite before opening or updating a pull request:

```bash
pnpm check
pnpm typecheck
pnpm test
```
