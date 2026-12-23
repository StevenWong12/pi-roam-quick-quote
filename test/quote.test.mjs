import assert from "node:assert/strict";
import test from "node:test";
import { makeQuote, place } from "../quote.ts";

test("ignore whitespace", () => assert.equal(makeQuote(" \n "), null));
test("preserve multiline text and give repeated quotes unique IDs", () => {
	const a = makeQuote("  abc\r\n中文");
	assert.equal(a.text, "  abc\n中文");
	assert.equal(a.label, "abc 中文");
	assert.notEqual(a.id, makeQuote(a.text).id);
});
test("truncate the preview without cutting a surrogate pair", () => {
	assert.equal(makeQuote("🌱".repeat(60)).label, `${"🌱".repeat(56)}…`);
});
test("fit near top-left corner", () => {
	assert.deepEqual(place({ left: 0, right: 3, top: 0, bottom: 22 }, 500, 300, 60, 32), { left: 6, top: 29 });
});
