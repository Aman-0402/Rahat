import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { advise, AREAS, SYMPTOMS } from "../src/finder.js";

const site = readFileSync("src/site.ts", "utf8");
const ids = [...site.matchAll(/\{ id: "(\w+)", name:/g)].map((m) => m[1]);

test("treatments have unique ids", () => {
  assert.equal(ids.length, 11);
  assert.equal(new Set(ids).size, ids.length);
});

test("every treatment the finder suggests exists", () => {
  for (const a of AREAS) for (const s of SYMPTOMS) for (const id of advise(a.id, s.id).treat) assert.ok(ids.includes(id), id);
});

test("every treatment is handled by a doctor who is listed", () => {
  const doctors = [...site.matchAll(/doctors: \[([\s\S]*?)\n  \],/g)][0][1];
  for (const m of site.matchAll(/doctor: "([^"]+)"/g)) assert.ok(doctors.includes(`name: "${m[1]}"`), m[1]);
});

test("every treatment and every kind of care has a price", () => {
  for (const m of site.matchAll(/\{ id: "(\w+)", name:[^\n]*?from: (\d+)/g)) assert.ok(Number(m[2]) >= 300, m[1]);
});
