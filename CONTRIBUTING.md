# Contributing to SceneShard Examples

Thank you for contributing showcase projects and reference templates for SceneShard!

## Prerequisites

- **Node.js** `>= 22.15.0` (LTS 22 or 24)
- **pnpm** `12.x`
- **Godot** `4.8-stable` (optional locally; recommended when authoring or modifying `.tscn` / `.gd` scenes)

## Common Commands

```bash
pnpm install        # Install verification dependencies
pnpm check          # Run Biome lint + format checks
pnpm typecheck      # Type-check example configs and test harnesses
pnpm test           # Validate example project manifests and templates
```

## Pull Request Guidelines

1. Keep each showcase project self-contained inside `examples/<slug>/` with a `project.godot`, `README.md`, and standard Godot `4.8` scene layout so any developer can open or export it directly in stock Godot.
2. Run `pnpm check && pnpm typecheck && pnpm test` before opening a PR.
3. Ensure all contributed scripts, scenes, and sample assets can be distributed under the repository's dual `MIT OR Apache-2.0` license.

## Licensing of Contributions

`SceneShard/examples` is dual-licensed under either of:

- **MIT License** ([`LICENSE-MIT`](./LICENSE-MIT))
- **Apache License, Version 2.0** ([`LICENSE-APACHE`](./LICENSE-APACHE))

at your option.

Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in the work by you, as defined in the Apache-2.0 license, shall be dual licensed as above, without any additional terms or conditions.
