const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync, statSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = file => readFileSync(path.join(root, file), "utf8");
const page = read("index.html");
const configSource = read("portfolio.js");
const profile = vm.runInNewContext(configSource + "\nportfolio");
const rules = vm.runInNewContext(read("scripts/demos.js") + "\ndemoRules");

function nonempty(value) {
  assert.equal(typeof value, "string");
  assert.ok(value.trim(), "Expected nonempty text");
}
function https(url) {
  assert.equal(new URL(url).protocol, "https:", url);
}
function asset(file) {
  nonempty(file);
  if (/^https:\/\//.test(file)) return;
  assert.ok(!file.startsWith("/") && !file.includes(".."), file);
  const stats = statSync(path.join(root, file));
  assert.ok(stats.isFile() && stats.size > 0, file);
}

test("Profile has a usable name, email, time zone and public links", () => {
  assert.ok(profile.name.length);
  profile.name.forEach(nonempty);
  nonempty(profile.role);
  assert.match(profile.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  new Intl.DateTimeFormat("en", {timeZone: profile.timeZone}).format();
  [profile.github, profile.linkedin, profile.repository].filter(Boolean).forEach(https);
  if (profile.repository) assert.match(profile.repository, /^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/);
  for (const [, field] of page.matchAll(/data-field="([^"]+)"/g)) {
    assert.equal(typeof profile[field], "string", field);
  }
});

test("Day and night images and local page assets exist", () => {
  asset(profile.landscape.day);
  asset(profile.landscape.night);
  for (const [, url] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!url.startsWith("#")) asset(url);
  }
  for (const [, file] of read("styles/site.css").matchAll(/url\("\.\.\/([^"]+)"\)/g)) asset(file);
});

test("HTML symbols and section anchors resolve to unique identifiers", () => {
  const ids = Array.from(page.matchAll(/\sid="([^"]+)"/g), m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, anchor] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(anchor), anchor);
  for (const file of ["scripts/site.js", "scripts/demos.js"]) new vm.Script(read(file));
});

test("Project examples have complete case studies, covers and valid links", () => {
  assert.ok(profile.projects.length);
  for (const project of profile.projects) {
    for (const key of ["title", "category", "summary", "problem", "solution"]) nonempty(project[key]);
    asset(project.image);
    assert.ok(project.stack.length > 0);
    for (const [name, href] of project.links || []) {
      nonempty(name);
      https(href);
    }
    if (project.demo) assert.ok(read("scripts/demos.js").includes('"' + project.demo + '"'), project.demo);
  }
});

test("Learning groups include topics and an example from practice", () => {
  for (const group of profile.journey?.groups ?? []) {
    [group.label, group.range, group.takeaway].forEach(nonempty);
    assert.ok(group.lessons.length);
    group.lessons.forEach(nonempty);
    if (group.link) https(group.link[1]);
  }
});

test("Referral demo keeps referred and direct checkouts distinct", () => {
  assert.equal(rules.checkout("referred")[0], "Affiliate checkout");
  assert.equal(rules.checkout("direct")[0], "Direct checkout");
});

test("An unknown or failed referral lookup never silently becomes a direct checkout", () => {
  for (const value of ["error", "unknown", "", null, undefined]) {
    assert.equal(rules.checkout(value)[0], "Retry lookup");
  }
});

test("Wardrobe demo uses the correct boundaries for whole degrees Fahrenheit", () => {
  for (const [degrees, label] of [[28,"Cold"],[65,"Cold"],[66,"Warm"],[85,"Warm"],[86,"Hot"],[100,"Hot"]]) {
    assert.equal(rules.wardrobe(degrees).split(" · ")[0], label);
  }
});

test("Caption validation rejects blank, short, or too-long text", () => {
  for (const text of ["", "   ", " a ", "x".repeat(46)]) assert.equal(rules.validCaption(text), false);
  for (const text of ["OR", "  Bend  ", "x".repeat(45)]) assert.equal(rules.validCaption(text), true);
});
