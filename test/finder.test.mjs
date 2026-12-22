import assert from "node:assert/strict";
import { test } from "node:test";
import { AREAS, SYMPTOMS, advise } from "../src/finder.js";

test("every place and feeling gives an answer with a cause, a tip and a treatment", () => {
  for (const a of AREAS) for (const s of SYMPTOMS) {
    const r = advise(a.id, s.id);
    assert.ok(r, `${a.id} ${s.id}`);
    assert.ok(r.cause && r.why && r.tip && r.treat.length && ["today", "soon"].includes(r.urgency), `${a.id} ${s.id}`);
  }
});

test("injury and numbness need a visit today, stiffness within days", () => {
  assert.equal(advise("knee", "injury").urgency, "today");
  assert.equal(advise("lowerback", "numb").urgency, "today");
  assert.equal(advise("knee", "stiff").urgency, "soon");
});

test("leg pain from the lower back points to a slipped disc and sciatica", () => {
  assert.deepEqual(advise("lowerback", "radiate").treat, ["disc", "physio"]);
  assert.match(advise("lowerback", "radiate").cause, /Sciatica/);
});

test("a fall on a limb points to fracture care", () => {
  for (const a of ["shoulder", "arm", "hip", "foot"]) assert.equal(advise(a, "injury").treat[0], "fracture");
});

test("a place with no special answer falls back to the general one", () => {
  assert.equal(advise("upperback", "swell").cause, "Inflammation in the joint");
});

test("unknown input gives nothing", () => {
  assert.equal(advise("elbowx", "stiff"), null);
  assert.equal(advise("knee", "itch"), null);
});
