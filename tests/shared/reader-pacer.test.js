// Run from repo root: node --test
// Pure logic of the vertical pacer and fixation lines (assets/reader.js, issue 02).
const test = require("node:test");
const assert = require("node:assert/strict");
const reader = require("../../assets/reader.js");

const rect = (left, top, width, height) => ({ left, top, right: left + width, bottom: top + height, width, height });

test("groupLines merges the rects of one visual line and orders lines top to bottom", () => {
  // Line 2 is reported first; line 1 is split into a text run, an inline <code> (taller) and another run.
  const rects = [
    rect(10, 130, 200, 20),
    rect(10, 100, 80, 20), rect(92, 98, 40, 24), rect(134, 100, 300, 20),
  ];
  assert.deepEqual(reader.groupLines(rects), [
    { left: 10, right: 434, top: 98, bottom: 122 },
    { left: 10, right: 210, top: 130, bottom: 150 },
  ]);
});

test("groupLines ignores empty and hairline rects", () => {
  const rects = [rect(10, 100, 0, 20), rect(10, 100, 300, 2), rect(10, 100, 120, 20)];
  assert.deepEqual(reader.groupLines(rects), [{ left: 10, right: 130, top: 100, bottom: 120 }]);
  assert.deepEqual(reader.groupLines([]), []);
});

test("wordsPerLine splits the block's words over its lines in proportion to line width", () => {
  const lines = [{ left: 0, right: 600 }, { left: 0, right: 600 }, { left: 0, right: 300 }];
  assert.deepEqual(reader.wordsPerLine(25, lines), [10, 10, 5]);
});

test("wordsPerLine gives every line at least one word", () => {
  // A heading wrapped into a long line and a one-word tail; an empty block still sweeps its line.
  assert.deepEqual(reader.wordsPerLine(4, [{ left: 0, right: 600 }, { left: 0, right: 20 }]), [4, 1]);
  assert.deepEqual(reader.wordsPerLine(0, [{ left: 0, right: 600 }]), [1]);
  assert.deepEqual(reader.wordsPerLine(10, []), []);
});

test("sweepMs is words / WPM minutes, in milliseconds", () => {
  assert.equal(reader.sweepMs(10, 300), 2000);
  assert.equal(reader.sweepMs(12, 800), 900);
  assert.equal(reader.sweepMs(1, 150), 400);
});

// Block descriptor, built in the DOM from the pacer's selectors:
// { stop: matches pre/table/.flow/figure/svg.diagram/.quiz/.order/.timer/closed details,
//   prose: matches h1-h4/p/li/dt/dd/summary/figcaption/blockquote,
//   inStop: has a stop ancestor inside <main>, inNav: inside <nav>, hasProse: contains a prose element }
const block = d => ({ stop: false, prose: false, inStop: false, inNav: false, hasProse: false, ...d });

test("classifyBlock: innermost prose blocks are swept line by line", () => {
  assert.equal(reader.classifyBlock(block({ prose: true })), "prose");
  // <li><p>..</p></li> or <blockquote><p>..</p></blockquote>: only the inner <p> is swept.
  assert.equal(reader.classifyBlock(block({ prose: true, hasProse: true })), "skip");
});

test("classifyBlock: non-prose blocks stop the pacer, and everything inside them is skipped", () => {
  assert.equal(reader.classifyBlock(block({ stop: true, hasProse: true })), "stop");
  // .quiz rendered by bank-quiz.js contains <p class="prompt">: the pacer must not enter the quiz.
  assert.equal(reader.classifyBlock(block({ prose: true, inStop: true })), "skip");
  // A <pre> inside a <table> cell: the outer stop already covers it.
  assert.equal(reader.classifyBlock(block({ stop: true, inStop: true })), "skip");
});

test("classifyBlock: anything inside <nav> is skipped", () => {
  assert.equal(reader.classifyBlock(block({ prose: true, inNav: true })), "skip");
  assert.equal(reader.classifyBlock(block({ stop: true, inNav: true })), "skip");
});

const line = (top, bottom) => ({ type: "line", top, bottom });
const stop = (top, bottom) => ({ type: "stop", top, bottom });

test("nearestLine picks the line whose middle is closest to y, never a stop", () => {
  const items = [line(100, 120), line(124, 144), stop(160, 600), line(620, 640)];
  assert.equal(reader.nearestLine(items, 0), 0);
  assert.equal(reader.nearestLine(items, 131), 1);
  assert.equal(reader.nearestLine(items, 400), 3); // inside the stop block, nearer the line after it
  assert.equal(reader.nearestLine(items, 5000), 3);
});

test("nearestLine returns -1 when there is no line", () => {
  assert.equal(reader.nearestLine([], 100), -1);
  assert.equal(reader.nearestLine([stop(0, 500)], 100), -1);
});

test("effectiveFixN uses the preference, but only 2 parts on screens under 600px", () => {
  assert.equal(reader.effectiveFixN(3, 1024), 3);
  assert.equal(reader.effectiveFixN(4, 600), 4);
  assert.equal(reader.effectiveFixN(4, 599), 2);
  assert.equal(reader.effectiveFixN(2, 390), 2);
});

test("fixationXs divides the text column into N equal parts", () => {
  assert.deepEqual(reader.fixationXs(100, 700, 3), [300, 500]);
  assert.deepEqual(reader.fixationXs(0, 400, 4), [100, 200, 300]);
  assert.deepEqual(reader.fixationXs(20, 380, 2), [200]);
});
