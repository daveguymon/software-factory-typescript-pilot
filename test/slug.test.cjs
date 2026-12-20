const assert = require("node:assert/strict");
const { test } = require("node:test");
const { slug } = require("../dist/slug.js");

test("normalizes whitespace and case", () => {
  assert.equal(slug("  Software   Factory "), "software-factory");
});

test("normalizes adjacent separators", () => {
  assert.equal(slug("Two__ words"), "two-words");
});
