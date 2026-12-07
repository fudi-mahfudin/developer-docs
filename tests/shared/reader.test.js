// Run from repo root: node --test
// Pure logic of the reading tool frame (assets/reader.js): preferences, keyboard shortcuts, lesson navigation.
// Pacer and TTS logic have their own test files (issues 02 and 03).
const test = require("node:test");
const assert = require("node:assert/strict");
const reader = require("../../assets/reader.js");

const DEFAULTS = { guide: true, fix: true, fixN: 3, wpm: 300, rate: 1.5, voice: null };

test("normalizePrefs fills every missing or broken value with the default", () => {
  assert.deepEqual(reader.normalizePrefs(undefined), DEFAULTS);
  assert.deepEqual(reader.normalizePrefs(null), DEFAULTS);
  assert.deepEqual(reader.normalizePrefs("rusak"), DEFAULTS);
  assert.deepEqual(reader.normalizePrefs({ guide: "ya", fix: 1, fixN: "x", wpm: NaN, rate: {}, voice: 42 }), DEFAULTS);
});

test("normalizePrefs keeps valid values", () => {
  const p = { guide: false, fix: false, fixN: 4, wpm: 450, rate: 0.75, voice: "Damayanti" };
  assert.deepEqual(reader.normalizePrefs(p), p);
  assert.deepEqual(reader.normalizePrefs({ wpm: "500" }), { ...DEFAULTS, wpm: 500 });
});

test("normalizePrefs clamps numbers to their range and snaps them to the step", () => {
  assert.deepEqual(reader.normalizePrefs({ wpm: 100, rate: 0.1, fixN: 1 }), { ...DEFAULTS, wpm: 150, rate: 0.75, fixN: 2 });
  assert.deepEqual(reader.normalizePrefs({ wpm: 9000, rate: 5, fixN: 9 }), { ...DEFAULTS, wpm: 800, rate: 2, fixN: 4 });
  assert.deepEqual(reader.normalizePrefs({ wpm: 312, rate: 1.3, fixN: 2.6 }), { ...DEFAULTS, wpm: 300, rate: 1.25, fixN: 3 });
});

// Fake localStorage: the browser one throws in some private modes and when blocked on file://.
const memoryStorage = (init = {}) => {
  const data = { ...init };
  return { data, getItem: k => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); } };
};
const brokenStorage = { getItem() { throw new Error("SecurityError"); }, setItem() { throw new Error("SecurityError"); } };

test("savePrefs and loadPrefs round-trip the preferences through storage", () => {
  const store = memoryStorage();
  const p = { ...DEFAULTS, guide: false, wpm: 425, voice: "Damayanti" };
  reader.savePrefs(store, p);
  assert.deepEqual(reader.loadPrefs(store), p);
});

test("loadPrefs falls back to defaults on missing, corrupt or unavailable storage", () => {
  assert.deepEqual(reader.loadPrefs(memoryStorage()), DEFAULTS);
  assert.deepEqual(reader.loadPrefs(memoryStorage({ [reader.PREFS_KEY]: "{bukan json" })), DEFAULTS);
  assert.deepEqual(reader.loadPrefs(memoryStorage({ [reader.PREFS_KEY]: '{"wpm":9999}' })), { ...DEFAULTS, wpm: 800 });
  assert.deepEqual(reader.loadPrefs(brokenStorage), DEFAULTS);
  assert.deepEqual(reader.loadPrefs(null), DEFAULTS);
  assert.doesNotThrow(() => reader.savePrefs(brokenStorage, DEFAULTS));
  assert.doesNotThrow(() => reader.savePrefs(null, DEFAULTS));
});

// keyAction takes a descriptor of the keydown, not a DOM event: { key, altKey, ctrlKey, metaKey, shiftKey,
// inEditable (focus in input/textarea/select/contenteditable), inHScroll (focus inside a horizontally scrollable element) }.
const key = (k, extra = {}) => ({ key: k, altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, inEditable: false, inHScroll: false, ...extra });

test("keyAction maps each shortcut of the spec to its action", () => {
  const expected = {
    g: "guide", p: "pacer", d: "fix", k: "tts", j: "ttsPrev", l: "ttsNext",
    "[": "slower", "]": "faster", ArrowLeft: "prevLesson", ArrowRight: "nextLesson",
  };
  Object.entries(expected).forEach(([k, action]) => assert.equal(reader.keyAction(key(k)), action, k));
  assert.equal(reader.keyAction(key("G")), "guide", "Caps Lock still counts");
});

test("keyAction ignores other keys, including Space", () => {
  [" ", "a", "Enter", "ArrowUp", "PageDown", "Escape"].forEach(k => assert.equal(reader.keyAction(key(k)), null, k));
});

test("keyAction ignores any modifier so browser and OS shortcuts keep working", () => {
  ["altKey", "ctrlKey", "metaKey", "shiftKey"].forEach(m => {
    assert.equal(reader.keyAction(key("p", { [m]: true })), null, m);
    assert.equal(reader.keyAction(key("ArrowLeft", { [m]: true })), null, m);
  });
});

test("keyAction lets AltGr (Ctrl+Alt) type [ and ] so the speed keys work on such layouts", () => {
  const altGr = { ctrlKey: true, altKey: true };
  assert.equal(reader.keyAction(key("[", altGr)), "slower");
  assert.equal(reader.keyAction(key("]", altGr)), "faster");
  ["p", "g", "ArrowLeft"].forEach(k => assert.equal(reader.keyAction(key(k, altGr)), null, `Ctrl+Alt+${k}`));
  assert.equal(reader.keyAction(key("[", { ...altGr, metaKey: true })), null, "Cmd still blocks");
  ["altKey", "ctrlKey", "metaKey", "shiftKey"].forEach(m => assert.equal(reader.keyAction(key("]", { [m]: true })), null, m));
});

test("keyAction ignores keys typed into form fields", () => {
  ["g", "k", "[", "ArrowRight"].forEach(k => assert.equal(reader.keyAction(key(k, { inEditable: true })), null, k));
});

test("keyAction leaves arrows to a horizontally scrollable element, but other shortcuts still work there", () => {
  assert.equal(reader.keyAction(key("ArrowLeft", { inHScroll: true })), null);
  assert.equal(reader.keyAction(key("ArrowRight", { inHScroll: true })), null);
  assert.equal(reader.keyAction(key("p", { inHScroll: true })), "pacer");
});

// lessonTarget takes descriptors of the links in nav.lesson-nav: { rel, href }.
const NAV = [
  { rel: "prev", href: "0001-intro.html" },
  { rel: "", href: "../index.html" },
  { rel: "next", href: "0003-lanjut.html" },
];

test("lessonTarget picks the rel=prev or rel=next link", () => {
  assert.equal(reader.lessonTarget(NAV, "prev"), "0001-intro.html");
  assert.equal(reader.lessonTarget(NAV, "next"), "0003-lanjut.html");
  assert.equal(reader.lessonTarget([{ rel: "nofollow next", href: "b.html" }], "next"), "b.html");
});

test("lessonTarget gives null on the first/last lesson and on pages without lesson-nav", () => {
  assert.equal(reader.lessonTarget(NAV.slice(1), "prev"), null);
  assert.equal(reader.lessonTarget(NAV.slice(0, 2), "next"), null);
  assert.equal(reader.lessonTarget([], "next"), null);
  assert.equal(reader.lessonTarget([{ rel: "previous", href: "x.html" }], "prev"), null);
});

// The caller picks which speed: "rate" while TTS is the active mode, otherwise "wpm" (spec: [ and ]).
test("bumpSpeed moves the TTS rate or the WPM by one step, within range", () => {
  const p = reader.normalizePrefs(null);
  assert.deepEqual(reader.bumpSpeed(p, 1, "rate"), { ...p, rate: 1.75 });
  assert.deepEqual(reader.bumpSpeed(p, -1, "wpm"), { ...p, wpm: 275 });
  assert.equal(reader.bumpSpeed({ ...p, rate: 2 }, 1, "rate").rate, 2);
  assert.equal(reader.bumpSpeed({ ...p, wpm: 150 }, -1, "wpm").wpm, 150);
  assert.equal(reader.bumpSpeed(p, 1, "lain"), p, "unknown key leaves prefs unchanged");
});
