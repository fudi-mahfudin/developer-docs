// Run from repo root: node --test
// Pure TTS logic of the reading tool (assets/reader.js, issue 03): which blocks are read and how they are
// worded, where reading starts, when the page scrolls, and which voice is used.
// Blocks are described as a light tree (what the DOM side builds from <main>):
//   element = { tag, classes?, open?, label?, ref?, children?: [element | string] }
const test = require("node:test");
const assert = require("node:assert/strict");
const reader = require("../../assets/reader.js");

// Tiny tree builder: h("p.line.dev", { ref: 1 }, "text", h("code", "x")).
const h = (sel, ...rest) => {
  const [tag, ...classes] = sel.split(".");
  const props = rest[0] && typeof rest[0] === "object" && !rest[0].tag ? rest.shift() : {};
  return { tag, classes, ...props, children: rest };
};
const texts = tree => reader.ttsSegments(tree).map(s => s.text);

test("ttsSegments reads headings, paragraphs, list items and figcaptions in document order", () => {
  const tree = h("main",
    h("h1", "Judul"),
    h("p", { ref: "p1" }, "Paragraf  pertama\n  dua baris."),
    h("h2", "Sub"),
    h("ul", h("li", "Satu"), h("li", "Dua")),
    h("h3", "Kecil"),
    h("figure", h("figcaption", "Keterangan gambar")),
  );
  assert.deepEqual(texts(tree), ["Judul", "Paragraf pertama dua baris.", "Sub", "Satu", "Dua", "Kecil", "Keterangan gambar"]);
  assert.equal(reader.ttsSegments(tree)[1].ref, "p1");
});

test("ttsSegments skips code blocks, quizzes, ordering and timer widgets, nav and the reader's own UI", () => {
  const tree = h("main",
    h("p", "Dibaca"),
    h("pre", h("code", "const x = 1;")),
    h("div.quiz", h("p", "Soal?"), h("ul", h("li", "Pilihan"))),
    h("div.order", h("li", "Langkah")),
    h("div.timer", h("p", "05:00")),
    h("nav.lesson-nav", h("p", "← Sebelumnya")),
    h("div.rd-ui", h("p", "Panel")),
    h("p", "Juga dibaca"),
  );
  assert.deepEqual(texts(tree), ["Dibaca", "Juga dibaca"]);
});

test("ttsSegments reads only the summary of a closed details, and everything of an open one", () => {
  const closed = h("details", h("summary", "Lihat jawaban"), h("p", "Jawabannya"));
  const open = h("details", { open: true }, h("summary", "Lihat jawaban"), h("p", "Jawabannya"));
  const nested = h("details", h("summary", "Luar"), h("details", h("summary", "Dalam"), h("p", "x")));
  assert.deepEqual(texts(h("main", closed)), ["Lihat jawaban"]);
  assert.deepEqual(texts(h("main", open)), ["Lihat jawaban", "Jawabannya"]);
  assert.deepEqual(texts(h("main", nested)), ["Luar"]);
});

test("ttsSegments reads inline code as is and drops citation numbers", () => {
  const tree = h("main", h("p",
    "Pakai ", h("code", "fs.createReadStream()"), " untuk file ", h("strong", "besar"), ".",
    h("sup.cite", h("a", "[1]")), h("sup.cite", h("a", "[2]")),
  ));
  assert.deepEqual(texts(tree), ["Pakai fs.createReadStream() untuk file besar."]);
});

test("ttsSegments reads a list item's own text and its nested blocks as separate segments", () => {
  const tree = h("main", h("ol",
    h("li", "Induk", h("ul", h("li", "Anak satu"), h("li", "Anak dua"))),
    h("li", h("p", "Paragraf dalam li")),
  ));
  assert.deepEqual(texts(tree), ["Induk", "Anak satu", "Anak dua", "Paragraf dalam li"]);
});

test("ttsStartIndex starts at the first block reaching the reading line at 35% of the viewport", () => {
  const vh = 1000; // reading line at y = 350
  const rects = [{ top: -400, bottom: -100 }, { top: 100, bottom: 300 }, { top: 320, bottom: 600 }, { top: 700, bottom: 900 }];
  assert.equal(reader.ttsStartIndex(rects, vh), 2);
  assert.equal(reader.ttsStartIndex([{ top: 500, bottom: 800 }, { top: 900, bottom: 950 }], vh), 0, "top of page");
  assert.equal(reader.ttsStartIndex([{ top: 200, bottom: 400 }], vh), 0, "block spanning the line");
});

test("ttsStartIndex starts at the first block when the page is not scrolled yet", () => {
  const rects = [{ top: 40, bottom: 120 }, { top: 140, bottom: 300 }, { top: 320, bottom: 600 }];
  assert.equal(reader.ttsStartIndex(rects, 1000, 0), 0);
  assert.equal(reader.ttsStartIndex(rects, 1000, 200), 2);
});

test("ttsStartIndex starts at the last block when the view is past all of them, and -1 with no blocks", () => {
  assert.equal(reader.ttsStartIndex([{ top: -900, bottom: -500 }, { top: -400, bottom: 100 }], 1000), 1);
  assert.equal(reader.ttsStartIndex([], 1000), -1);
});

test("ttsScrollDelta leaves the page alone while the block lies within 10-70% of the viewport", () => {
  assert.equal(reader.ttsScrollDelta({ top: 100, bottom: 400 }, 1000), 0);
  assert.equal(reader.ttsScrollDelta({ top: 650, bottom: 700 }, 1000), 0);
});

test("ttsScrollDelta scrolls a block whose bottom runs past 70% so its top lands at 20%", () => {
  assert.equal(reader.ttsScrollDelta({ top: 650, bottom: 1100 }, 1000), 450, "top at 65%, mostly below the fold");
  assert.equal(reader.ttsScrollDelta({ top: 400, bottom: 750 }, 1000), 200);
});

test("ttsScrollDelta aligns a block taller than 60% of the viewport at 10%, and then leaves it", () => {
  assert.equal(reader.ttsScrollDelta({ top: 500, bottom: 1300 }, 1000), 400);
  assert.equal(reader.ttsScrollDelta({ top: -500, bottom: 300 }, 1000), -600);
  assert.equal(reader.ttsScrollDelta({ top: 100, bottom: 1500 }, 1000), 0, "already aligned: no scroll loop");
});

test("ttsScrollDelta scrolls a block outside 10-70% so its top lands at 20% of the viewport", () => {
  assert.equal(reader.ttsScrollDelta({ top: 950, bottom: 1100 }, 1000), 750);
  assert.equal(reader.ttsScrollDelta({ top: 2500, bottom: 2600 }, 1000), 2300);
  assert.equal(reader.ttsScrollDelta({ top: 50, bottom: 300 }, 1000), -150);
  assert.equal(reader.ttsScrollDelta({ top: -600, bottom: -200 }, 1000), -800);
});

// Shaped like SpeechSynthesisVoice.
const voice = (name, lang, extra = {}) => ({ name, lang, voiceURI: `uri:${name}`, default: false, ...extra });
const ALL = [
  voice("Samantha", "en-US", { default: true }),
  voice("Damayanti", "id-ID"),
  voice("Google Bahasa Indonesia", "id_ID"),
  voice("Indonesian", "id"),
  voice("Idish", "idx-XX"),
];

test("ttsVoices keeps only Indonesian voices (id-ID, id_ID, id)", () => {
  assert.deepEqual(reader.ttsVoices(ALL, null).list.map(v => v.name), ["Damayanti", "Google Bahasa Indonesia", "Indonesian"]);
  assert.deepEqual(reader.ttsVoices([voice("Samantha", "en-US")], null), { list: [], selected: null });
  assert.deepEqual(reader.ttsVoices(undefined, null), { list: [], selected: null });
});

test("ttsVoices selects the saved voice, else the Indonesian default, else the first", () => {
  assert.equal(reader.ttsVoices(ALL, "uri:Indonesian").selected.name, "Indonesian");
  assert.equal(reader.ttsVoices(ALL, "uri:Samantha").selected.name, "Damayanti", "saved voice is not Indonesian");
  assert.equal(reader.ttsVoices(ALL, "uri:hilang").selected.name, "Damayanti");
  const withDefault = [...ALL, voice("Bawaan", "id-ID", { default: true })];
  assert.equal(reader.ttsVoices(withDefault, null).selected.name, "Bawaan");
});

test("ttsSegments reads a blockquote's bare text (interview prompts) and its paragraphs", () => {
  const tree = h("main",
    h("blockquote", "\"Rancang sistem typeahead.\" (45 menit)"),
    h("blockquote", h("p", "Kutipan berparagraf")),
  );
  assert.deepEqual(texts(tree), ["\"Rancang sistem typeahead.\" (45 menit)", "Kutipan berparagraf"]);
});

test("ttsSegments reads each table body row as 'header: value' per cell, one segment per row", () => {
  const tree = h("main", h("table",
    h("thead", h("tr", h("th", "Request"), h("th", "Round trip"), h("th", "Catatan"))),
    h("tbody",
      h("tr", { ref: "r1" }, h("td", "Pertama"), h("td", "TCP 1 + TLS 1 = ", h("strong", "3 RTT")), h("td", "")),
      h("tr", h("td", "Berikutnya"), h("td", "1 RTT", h("sup.cite", "[3]")), h("td", "cepat")),
    ),
  ));
  assert.deepEqual(reader.ttsSegments(tree), [
    { ref: "r1", text: "Request: Pertama. Round trip: TCP 1 + TLS 1 = 3 RTT" },
    { ref: undefined, text: "Request: Berikutnya. Round trip: 1 RTT. Catatan: cepat" },
  ]);
});

test("ttsSegments reads a table without a header row as its plain cells", () => {
  const tree = h("main", h("table", h("tbody", h("tr", h("td", "a"), h("td", "b")))));
  assert.deepEqual(texts(tree), ["a. b"]);
});

test("ttsSegments reads a diagram as 'Diagram: ' plus its aria-label and ignores its drawn text", () => {
  const tree = h("main", h("figure.diagram-fig",
    h("svg.diagram", { label: "Producer menulis ke Writable." }, h("text", "write()")),
    h("svg", h("text", "ikon tanpa label")),
    h("svg.diagram", h("text", "tanpa aria-label")),
    h("figcaption", "Gambar 1"),
  ));
  assert.deepEqual(texts(tree), ["Diagram: Producer menulis ke Writable.", "Gambar 1"]);
});

test("ttsSegments reads a transcript line as 'Name: speech'; other transcript paragraphs read normally", () => {
  const tree = h("main", h("div.transcript",
    h("p.transcript-title", "Jangan: langsung ke solusi"),
    h("p.line.persona", h("span.speaker", "Pak Hendra"), " Saya mau aplikasi stok."),
    h("p.transcript-note", "Dev belum menjawab."),
    h("p.line.dev", h("span.speaker", "Dev"), "Kapan terakhir repot?"),
  ));
  assert.deepEqual(texts(tree), [
    "Jangan: langsung ke solusi",
    "Pak Hendra: Saya mau aplikasi stok.",
    "Dev belum menjawab.",
    "Dev: Kapan terakhir repot?",
  ]);
});

test("ttsSegments reads the same prose blocks as the pacer, including h4 and definition lists", () => {
  const tree = h("main",
    h("h4", "Judul kecil"),
    h("dl", h("dt", "Latency"), h("dd", "Waktu satu ", h("em", "request"), ".")),
  );
  assert.deepEqual(texts(tree), ["Judul kecil", "Latency", "Waktu satu request."]);
});

test("ttsSegments reads bare text directly inside a div as its own segment, then its blocks", () => {
  const tree = h("main",
    h("div.kicker", { ref: "k" }, "Lesson 0002 · Node.js"),
    h("div.win", h("strong", "Target:"), " Anda bisa menyebut fase.", h("p", "Paragraf")),
    h("div", "  "),
    h("div.arrow", "→"),
  );
  assert.deepEqual(texts(tree), ["Lesson 0002 · Node.js", "Target: Anda bisa menyebut fase.", "Paragraf"]);
  assert.equal(reader.ttsSegments(tree)[0].ref, "k");
});
