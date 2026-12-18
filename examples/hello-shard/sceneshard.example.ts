import { defineExampleShowcase } from "../../src/template-config.js";

export default defineExampleShowcase({
  slug: "hello-shard",
  title: "Hello Shard",
  godotVersion: "4.8",
  entryScene: "res://main.tscn",
  features: ["web-export", "gl-compatibility"],
});
