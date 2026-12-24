"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { appAddress } = require("../background.js");

const page = (address) => {
	const a = appAddress(address);
	return a && new URL(a).searchParams.get("url");
};

test("a page of a wiki", () => {
	assert.strictEqual(appAddress("https://nl.wikipedia.org/wiki/Gent"), "wikimanitas://open?url=https%3A%2F%2Fnl.wikipedia.org%2Fwiki%2FGent");
	assert.strictEqual(page("https://en.m.wikipedia.org/wiki/AC/DC?useskin=x#History"), "https://en.m.wikipedia.org/wiki/AC/DC");
	assert.strictEqual(page("https://nl.wikipedia.org/w/index.php?title=Gent&action=edit&section=2"), "https://nl.wikipedia.org/w/index.php?title=Gent");
	assert.strictEqual(page("https://nl.wikipedia.org/wiki/Caf%C3%A9_%26_bar%3F"), "https://nl.wikipedia.org/wiki/Caf%C3%A9_%26_bar%3F");
	assert.strictEqual(page("http://user:secret@commons.wikimedia.org/wiki/File:A.jpg"), "https://commons.wikimedia.org/wiki/File:A.jpg");
});

test("an item of Wikidata", () => {
	assert.strictEqual(page("https://www.wikidata.org/wiki/Q42#P31"), "https://www.wikidata.org/wiki/Q42");
});

test("anything else", () => {
	for (const x of ["https://example.org/wiki/Gent", "https://wikipedia.org.example.org/wiki/Gent", "https://notwikipedia.org/wiki/A", "https://www.wikidata.org/wiki/Property:P31", "https://phabricator.wikimedia.org/wiki/A", "https://nl.wikipedia.org/", "https://nl.wikipedia.org/wiki/", "https://nl.wikipedia.org/w/index.php?search=x", "javascript:alert(1)", "about:blank", "", undefined])
		assert.strictEqual(appAddress(x), null, x);
});

test("every language has every text", () => {
	const dir = path.join(__dirname, "..", "_locales");
	const keys = (l) => Object.keys(JSON.parse(fs.readFileSync(path.join(dir, l, "messages.json"), "utf8")));
	for (const l of fs.readdirSync(dir)) assert.deepStrictEqual(keys(l), keys("en"), l);
});
