import test from "node:test";
import assert from "node:assert/strict";
import { catalog } from "../catalog.js";
const item = {
  kind: "map",
  owner: "alice",
  id: "ginkgo",
  title: "银杏书院",
  version: "1.0.0",
  revision: "a".repeat(40),
  repository: "https://github.com/alice/ginkgo",
  playUrl: "https://alice.github.io/ginkgo/",
  creditsPath: "CREDITS.md",
};
test("目录只发布声明字段，重复作品和不安全的链接被拒绝", () => {
  assert.deepEqual(catalog([{ ...item, script: "ignored" }]), [item]);
  assert.throws(() => catalog([item, item]));
  for (const patch of [
    { playUrl: "javascript:alert(1)" },
    { playUrl: "https://campusgames.github.io/unreviewed/" },
    { revision: "main" },
    { owner: "someone-else" },
    { creditsPath: "../private.md" },
  ])
    assert.throws(() => catalog([{ ...item, ...patch }]));
});
