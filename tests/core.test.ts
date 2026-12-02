import { test } from "node:test";
import assert from "node:assert/strict";

process.env.AUTH_SECRET ??= "test-secret-0123456789-abcdefghijklmnopqrstuvwxyz";

test("tribute submission: accepts a valid submission and normalises email", async () => {
  const { TributeSubmissionSchema } = await import("../src/lib/validation");
  const r = TributeSubmissionSchema.safeParse({
    name: "  Ada Obi ", relationship: "Church", email: "ADA@Example.com ", tribute: "He was kind.", consent: true, website: "",
  });
  assert.ok(r.success);
  assert.equal(r.data.email, "ada@example.com");
  assert.equal(r.data.name, "Ada Obi");
});

test("tribute submission: rejects missing consent, bad email and filled honeypot", async () => {
  const { TributeSubmissionSchema, fieldErrors } = await import("../src/lib/validation");
  const r = TributeSubmissionSchema.safeParse({ name: "A", relationship: "Nope", email: "x", tribute: "", consent: false, website: "spam" });
  assert.ok(!r.success);
  const e = fieldErrors(r.error);
  for (const k of ["name", "relationship", "email", "tribute", "consent", "website"]) assert.ok(e[k], `expected error for ${k}`);
});

test("every relationship maps to a valid chapter", async () => {
  const { RELATIONSHIPS, RELATIONSHIP_TO_CATEGORY } = await import("../src/lib/validation");
  const { CATEGORY_IDS } = await import("../src/content/types");
  for (const r of RELATIONSHIPS) assert.ok(CATEGORY_IDS.includes(RELATIONSHIP_TO_CATEGORY[r].category));
});

test("toParagraphs splits on blank lines and trims", async () => {
  const { toParagraphs } = await import("../src/lib/validation");
  assert.deepEqual(toParagraphs("  First.\r\n\r\n Second. \n\nThird"), ["First.", "Second.", "Third"]);
});

test("session token: round-trips, and rejects tampering and expiry", async () => {
  const { encrypt, decrypt } = await import("../src/lib/auth/token");
  const sid = "65f0c0ffee0000000000abcd";
  const token = await encrypt(sid, new Date(Date.now() + 60_000));
  assert.equal((await decrypt(token))?.sid, sid);
  assert.equal(await decrypt(token.slice(0, -2) + "xx"), null);
  assert.equal(await decrypt(await encrypt(sid, new Date(Date.now() - 1000))), null);
  assert.equal(await decrypt(undefined), null);
});

test("passwords: hash verifies, wrong password and unknown user fail", async () => {
  const { hashPassword, verifyPassword } = await import("../src/lib/auth/password");
  const hash = await hashPassword("correct horse battery");
  assert.equal(await verifyPassword("correct horse battery", hash), true);
  assert.equal(await verifyPassword("wrong", hash), false);
  assert.equal(await verifyPassword("anything", null), false);
});

test("photo uploads are identified by their bytes, not their name", async () => {
  const { sniffImageType } = await import("../src/lib/media");
  assert.equal(sniffImageType(Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0])), "image/jpeg");
  assert.equal(sniffImageType(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), "image/png");
  assert.equal(sniffImageType(Buffer.from("<svg onload=alert(1)>")), null);
});

test("seed data: 26 tributes, unique ids, every chapter valid", async () => {
  const { TRIBUTES_SEED } = await import("../src/content/tributes.seed");
  const { CATEGORY_IDS } = await import("../src/content/types");
  assert.equal(TRIBUTES_SEED.length, 26);
  assert.equal(new Set(TRIBUTES_SEED.map((t) => t.id)).size, 26);
  for (const t of TRIBUTES_SEED) {
    assert.ok(CATEGORY_IDS.includes(t.cat), t.id);
    assert.ok(t.paras.length > 0, t.id);
  }
});

test("tribute text helpers: excerpt skips salutations; initials skip titles", async () => {
  const { excerpt, initials } = await import("../src/components/tributes/text");
  assert.equal(excerpt(["~ Daddy,", "Thank you."]), "Thank you.");
  assert.ok(excerpt(["word ".repeat(80)]).endsWith("…"));
  assert.equal(initials("Mrs. Agnes Abiodun Idowu"), "AA");
  assert.equal(initials("Engr. Ajasa ’Biodun"), "A’");
});
