import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import helloShard from "../examples/hello-shard/sceneshard.example.js";

const REPO_ROOT = resolve(import.meta.dirname, "..");

describe("SceneShard/examples repository hygiene & templates", () => {
  it("ships root dual-license files (MIT OR Apache-2.0) and AGENTS.md", () => {
    const mit = readFileSync(resolve(REPO_ROOT, "LICENSE-MIT"), "utf8");
    const apache = readFileSync(resolve(REPO_ROOT, "LICENSE-APACHE"), "utf8");
    const agents = readFileSync(resolve(REPO_ROOT, "AGENTS.md"), "utf8");

    expect(mit).toContain("MIT License");
    expect(mit).toContain("Copyright (c) 2026 Andrew Parker");
    expect(apache).toContain("Apache License");
    expect(apache).toContain("Version 2.0, January 2004");
    expect(agents).toContain("MIT OR Apache-2.0");
  });

  it("validates every showcase under examples/* has a Godot 4.8 project.godot and entry scene", () => {
    const examplesDir = resolve(REPO_ROOT, "examples");
    const slugs = readdirSync(examplesDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    expect(slugs).toContain("hello-shard");

    for (const slug of slugs) {
      const projectDir = resolve(examplesDir, slug);
      const projectGodotPath = resolve(projectDir, "project.godot");
      expect(existsSync(projectGodotPath)).toBe(true);

      const projectGodot = readFileSync(projectGodotPath, "utf8");
      expect(projectGodot).toContain("config_version=5");
      expect(projectGodot).toContain('"4.8"');
    }

    expect(helloShard.slug).toBe("hello-shard");
    expect(helloShard.godotVersion).toBe("4.8");
    expect(existsSync(resolve(examplesDir, "hello-shard", "main.tscn"))).toBe(true);
    expect(existsSync(resolve(examplesDir, "hello-shard", "main.gd"))).toBe(true);
  });
});
