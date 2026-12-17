// Shared checks for the odoo module tests (tests/odoo/modul-*.test.js). Not a test file: the name does not match
// Node's default `node --test` globs. Each module test calls moduleTests(config) once, then adds its own
// lesson-specific tests below it. Pola: tests/soledev/_module.js, disesuaikan dengan pengecualian track odoo
// (Lab (baca) di akhir lesson, contoh output berlabel, tautan ke file lab yang ada).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT, forTrack, assertCitesNumbered } = require("../helpers.js");

const od = forTrack("odoo");
const LESSONS_DIR = path.join(ROOT, "odoo", "lessons");

// HTML-escape a module name as it appears in the kicker ("View & UI" → "View &amp; UI").
const escapeHtml = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const decode = s => s.replace(/<[^>]+>/g, "")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

// Kicker lesson teknis (NOTES, pengecualian 1): "Lesson NNNN · Odoo · Modul <MODULE> · ±20 menit + lab baca".
const techKicker = (module, n) => `<div class="kicker">Lesson ${n} · Odoo · Modul ${escapeHtml(module)} · ±20 menit + lab baca</div>`;

// Contoh output: <p class="output-label">…</p> langsung diikuti <pre class="output"><code>…</code></pre>.
// Label wajib menyebut "ilustrasi" (Odoo tidak dijalankan) atau "hasil sungguhan" (skrip yang memang dijalankan).
const outputBlocks = html => [...html.matchAll(/<pre class="output"><code>([\s\S]*?)<\/code><\/pre>/g)].map(m => {
  const before = html.slice(0, m.index);
  const label = (before.match(/<p class="output-label">((?:(?!<\/p>)[\s\S])*)<\/p>\s*$/) || [])[1];
  return { label, text: decode(m[1]) };
});

// Tautan relatif lesson ke odoo/lab/ (mis. href="../lab/m01-python/x.py").
const labLinks = html => [...html.matchAll(/href="(\.\.\/lab\/[^"#]+)"/g)].map(m => m[1]);

// config: { MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS = {} }
// PREV_FILE/NEXT_FILE: file lesson tetangga di luar modul, atau null kalau belum ada (nav memakai slot disabled).
// KEYWORDS: { NNNN: ["kata kunci", ...] } dicek per lesson.
function moduleTests(config) {
  const { MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS = {} } = config;
  const NUMS = Object.keys(LESSONS);

  test(`modul ${MODULE}: topics, prefix ${PREFIX}, >=2 mc per topic, >=1 oral per lesson`, () => {
    od.assertModuleTopics(LESSONS, PREFIX);
  });

  test(`modul ${MODULE}: lessons are listed as tersedia in the index`, () => {
    od.assertListedAsTersedia(LESSONS);
  });

  test(`modul ${MODULE} covers the spec keywords per lesson`, () => {
    Object.entries(KEYWORDS).forEach(([n, words]) => {
      const html = od.readLesson(n);
      words.forEach(k => assert.ok(html.includes(k), `${n} belum membahas ${k}`));
    });
  });

  test(`modul ${MODULE}: kicker, one win, cites, code or diagram, quizzes and static orals match the bank`, () => {
    NUMS.forEach(n => {
      const html = od.readLesson(n);
      assert.ok(html.includes(techKicker(MODULE, n)), `${n}: kicker harus ${techKicker(MODULE, n)}`);
      assert.equal((html.match(/<div class="win">/g) || []).length, 1, `${n}: harus tepat satu target`);
      assertCitesNumbered(html, n);
      assert.match(html, /<svg class="diagram"|<div class="flow">|<pre><code>/, `${n}: butuh diagram atau blok kode`);
      LESSONS[n].topics.forEach(t =>
        assert.match(html, new RegExp(`data-bank-lesson="${n}" data-bank-topic="${t}"`), `${n}: kuis ${t} belum dirender`));
      const blocks = (html.match(/Lulus (jika|kalau) minimal 4 dari 6\./g) || []).length;
      assert.equal(blocks, od.lessonQuestions(n).oral.length, `${n}: blok lisan statis = soal lisan bank`);
    });
  });

  // Spec, pengecualian 1: bagian "Lab (baca)" di akhir lesson teknis, sesudah semua latihan.
  test(`modul ${MODULE}: every lesson ends with a Lab (baca) section after the exercises`, () => {
    NUMS.forEach(n => {
      const html = od.readLesson(n);
      const lab = html.search(/<h2>Lab \(baca\)/);
      assert.ok(lab > 0, `${n}: butuh <h2>Lab (baca)…`);
      assert.ok(html.lastIndexOf('<section class="exercise">') < lab, `${n}: Lab (baca) harus sesudah latihan`);
    });
  });

  // Spec, bagian Verifikasi: contoh output diberi label, dan lesson menautkan file lab lengkap yang memang ada.
  test(`modul ${MODULE}: every sample output is labelled ilustrasi or hasil sungguhan`, () => {
    NUMS.forEach(n => outputBlocks(od.readLesson(n)).forEach(({ label }, i) =>
      assert.match(label || "", /ilustrasi|hasil sungguhan/, `${n}: output #${i + 1} butuh <p class="output-label"> ilustrasi/hasil sungguhan`)));
  });

  test(`modul ${MODULE}: lessons link full lab files that exist`, () => {
    NUMS.forEach(n => {
      const links = labLinks(od.readLesson(n));
      assert.ok(links.length >= 1, `${n}: butuh tautan ke file lengkap di ../lab/`);
      links.forEach(l => assert.ok(fs.existsSync(path.join(LESSONS_DIR, l)), `${n}: ${l} tidak ada`));
    });
  });

  test(`modul ${MODULE}: at least one "Di lapangan" box`, () => {
    assert.ok(NUMS.some(n => /<strong>Di lapangan/.test(od.readLesson(n))), "modul butuh minimal satu kotak Di lapangan");
  });

  // ADR 0001 aturan 7: setiap modul teknis punya >= 1 soal oral "tulis kode" (sample = kode).
  test(`modul ${MODULE}: at least one oral asks to write code`, () => {
    const orals = NUMS.flatMap(n => od.lessonQuestions(n).oral);
    assert.ok(orals.some(q => /Tulis kode/.test(q.prompt) && q.sample.includes("\n")), "butuh soal lisan tulis kode");
  });

  test(`modul ${MODULE}: GLOSSARY section lists every topic slug of the module`, () => {
    const section = od.section("GLOSSARY.md", GLOSSARY_SECTION);
    NUMS.forEach(n => LESSONS[n].topics.forEach(t => assert.ok(section.includes(`\`${t}\` (${n})`), `GLOSSARY: slug ${t} (${n})`)));
  });

  test(`modul ${MODULE} nav: ${PREV_FILE} → ${NUMS.join(" → ")} → ${NEXT_FILE}`, () => {
    const files = [PREV_FILE, ...NUMS.map(n => LESSONS[n].file), NEXT_FILE];
    NUMS.forEach((n, i) => {
      const nav = (od.readLesson(n).match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
      assert.deepEqual([...nav.matchAll(/<a href="([^"]+)"/g)].map(m => m[1]), [files[i], files[i + 2]].filter(Boolean), `${n}: nav`);
    });
  });

  return NUMS;
}

// --- Membaca addon lab tanpa menjalankan Odoo ------------------------------------------------------------------------

// Opsi { skip } untuk test yang butuh python3 (parseAddon, py_compile): di-skip dengan alasan kalau python3 tidak ada.
const skipNoPython = !spawnSync("python3", ["--version"]).error ? false : "python3 tidak ada";

// Potongan s dari kemunculan pertama `from` sampai `to` berikutnya (atau sampai akhir kalau `to` kosong); "" kalau
// salah satunya tidak ada.
const between = (s, from, to) => {
  const a = s.indexOf(from);
  const b = to ? s.indexOf(to, a + 1) : s.length;
  return a < 0 || b < 0 ? "" : s.slice(a, b);
};

// Satu addon dibaca dengan ast/ElementTree/csv Python (tanpa import odoo). Nilai yang bukan literal Python dikirim
// sebagai {"$expr": source} dan diselesaikan di parseAddon (opsi expr).
const PARSE_ADDON = `
import ast, csv, json, sys, pathlib
import xml.etree.ElementTree as ET
addon = pathlib.Path(sys.argv[1])
def lit(x):
    try: return ast.literal_eval(x)
    except Exception: return {"$expr": ast.unparse(x)}
def is_call_on(v, mod):
    return isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == mod
mf = addon / "__manifest__.py"
manifest = ast.literal_eval(mf.read_text()) if mf.exists() else {}
classes, migrations = [], []
for f in sorted(addon.rglob("*.py")):
    if f.name == "__manifest__.py" or "__pycache__" in f.parts:
        continue
    src = f.read_text()
    tree = ast.parse(src)
    rel = f.relative_to(addon)
    if rel.parts[0] == "migrations":
        migrations.append({"file": str(rel),
                           "funcs": {n.name: {"args": [a.arg for a in n.args.args], "src": ast.get_source_segment(src, n)}
                                     for n in tree.body if isinstance(n, ast.FunctionDef)},
                           "imports": [ast.unparse(n) for n in tree.body if isinstance(n, (ast.Import, ast.ImportFrom))]})
    for node in tree.body:
        if not isinstance(node, ast.ClassDef):
            continue
        attrs, flds, methods = {}, {}, {}
        for st in node.body:
            if isinstance(st, ast.FunctionDef):
                methods[st.name] = {
                    "args": [a.arg for a in st.args.args],
                    "decorators": [ast.unparse(d) for d in st.decorator_list],
                    "calls": [ast.unparse(n.func) for n in ast.walk(st) if isinstance(n, ast.Call)],
                    "calls_super": any(isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)
                                       and isinstance(n.func.value, ast.Call) and getattr(n.func.value.func, "id", "") == "super"
                                       for n in ast.walk(st)),
                    "raises": sorted({ast.unparse(n.exc.func) for n in ast.walk(st)
                                      if isinstance(n, ast.Raise) and isinstance(n.exc, ast.Call)}),
                    "returns": [ast.unparse(n.value) if n.value is not None else None
                                for n in ast.walk(st) if isinstance(n, ast.Return)],
                    "loops": [ast.unparse(n) for n in ast.walk(st) if isinstance(n, (ast.For, ast.comprehension))],
                    "src": ast.get_source_segment(src, st),
                }
            elif isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name):
                name, v = st.targets[0].id, st.value
                if is_call_on(v, "fields"):
                    flds[name] = {"type": v.func.attr, "args": [lit(a) for a in v.args],
                                  "kwargs": {k.arg: lit(k.value) for k in v.keywords}}
                elif is_call_on(v, "models"):
                    attrs[name] = {"call": v.func.attr, "args": [lit(a) for a in v.args]}
                elif name.startswith("_"):
                    attrs[name] = lit(v)
        attrs.update(fields=flds, methods=methods, file=str(rel), folder=str(rel.parent), cls=node.name,
                     bases=[ast.unparse(b) for b in node.bases],
                     decorators=[ast.unparse(d) for d in node.decorator_list])
        classes.append(attrs)
def field_value(fld):
    if fld.get("type") == "xml" or fld.get("name") == "arch":
        return "".join(ET.tostring(c, encoding="unicode") for c in fld)
    return fld.get("ref") or fld.get("eval") or (fld.text or "").strip()
data = []
for kind in ("data", "demo"):
    for rel in manifest.get(kind, []):
        p = addon / rel
        entry = {"kind": kind, "file": rel, "exists": p.exists()}
        if p.exists() and rel.endswith(".csv"):
            with p.open(newline="") as fh:
                rows = list(csv.reader(fh))
            entry.update(header=rows[0], rows=rows[1:], table=[dict(zip(rows[0], r)) for r in rows[1:]])
        elif p.exists() and rel.endswith(".xml"):
            root = ET.parse(p).getroot()
            records = [{"id": el.get("id"), "model": el.get("model"),
                        "fields": {fld.get("name"): field_value(fld) for fld in el.findall("field")}}
                       for el in root.iter("record")]
            templates = [{"id": el.get("id"), "inherit_id": el.get("inherit_id"),
                          "arch": "".join(ET.tostring(c, encoding="unicode") for c in el)} for el in root.iter("template")]
            # Urutan definisi dan referensi xml id dalam file (record dan menuitem, juga di dalam <data>), plus pohon menu.
            menus, events = [], []
            def walk(m, parent):
                for attr in ("parent", "action"):
                    if m.get(attr):
                        events.append(["ref", m.get(attr)])
                menus.append({**m.attrib, **{k: m.get(k) for k in ("id", "action", "name", "sequence", "groups")},
                              "parent": m.get("parent") or parent})
                events.append(["def", m.get("id")])
                for c in m.findall("menuitem"):
                    walk(c, m.get("id"))
            for el in [c for el in root for c in (el if el.tag == "data" else [el])]:
                if el.tag == "record":
                    for e in el.iter():
                        if e.tag in ("field", "menuitem"):
                            for attr in ("ref", "parent", "action"):
                                if e.get(attr):
                                    events.append(["ref", e.get(attr)])
                    events.append(["def", el.get("id")])
                elif el.tag == "menuitem":
                    walk(el, None)
            entry.update(records=records, templates=templates, menus=menus, events=events, noupdate=root.get("noupdate"),
                         noupdate_ids=[el.get("id") for d in root.iter("data") if d.get("noupdate") == "1" for el in d.iter("record")])
        data.append(entry)
tests_dir = addon / "tests"
tests_init = tests_dir / "__init__.py"
print(json.dumps({"manifest": manifest, "classes": classes, "data": data, "migrations": migrations,
                  "tests": sorted(p.name for p in tests_dir.glob("test_*.py")) if tests_dir.exists() else [],
                  "tests_init": tests_init.read_text() if tests_init.exists() else None}))
`;

const isExpr = v => !!v && typeof v === "object" && !Array.isArray(v) && "$expr" in v;
const resolveExprs = (v, expr) => Array.isArray(v) ? v.map(x => resolveExprs(x, expr))
  : isExpr(v) ? expr(v.$expr)
    : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolveExprs(x, expr)])) : v;

const parsedAddons = new Map();
// parseAddon(dir, opts) → { manifest, classes, data, migrations, tests, tests_init }.
// - classes: satu per kelas di semua .py addon (kecuali manifest): atribut _xxx dan `x = models.Constraint(...)`
//   ({ call, args }), fields { nama: { type, args, kwargs } }, methods { nama: { args, decorators, calls, calls_super,
//   raises, returns, loops, src } }, file (relatif ke addon), folder (mis. "models"), cls, bases, decorators.
// - data: satu entri per file di manifest 'data' (dan 'demo' kalau kinds memuatnya): { kind, file, exists }, plus
//   CSV { header, rows, table } atau XML { records, templates, menus, events, noupdate, noupdate_ids }.
// - migrations: file di migrations/ { file, funcs { nama: { args, src } }, imports }.
// opts.folders: hanya kelas dari folder ini (mis. ["models"]). opts.kinds: default ["data"].
// opts.literalAttrs: buang atribut _xxx yang bukan literal. opts.expr: nilai non-literal → string (default "<expr>").
function parseAddon(dir, { folders, kinds = ["data"], literalAttrs = false, expr = () => "<expr>" } = {}) {
  if (!parsedAddons.has(dir)) {
    const r = spawnSync("python3", ["-I", "-c", PARSE_ADDON, dir], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    parsedAddons.set(dir, r.stdout);
  }
  const raw = JSON.parse(parsedAddons.get(dir));
  raw.classes = raw.classes.filter(c => !folders || folders.includes(c.folder)).map(c => literalAttrs
    ? Object.fromEntries(Object.entries(c).filter(([k, v]) => !(k.startsWith("_") && isExpr(v)))) : c);
  raw.data = raw.data.filter(d => kinds.includes(d.kind));
  return resolveExprs(raw, expr);
}

module.exports = { od, moduleTests, outputBlocks, labLinks, decode, escapeHtml, skipNoPython, between, parseAddon };
