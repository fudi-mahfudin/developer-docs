// Run from repo root: node --test
// Track Odoo, capstone 0051 (pengecualian durasi, menggantikan mock interview): brief klien fiktif
// (odoo/lab/capstone-brief.md, dirender di lesson) → latihan desain di kertas (model, field, method yang di-override,
// view, security, rencana test) dinilai dengan checklist → walkthrough solusi di <details>, kode lengkap di
// odoo/lab/capstone-solusi/. Modul Kasus nyata (0046–0049) tidak punya review sendiri dan diuji di sini lewat satu
// blok review (seam penguasaan). Mengerjakannya di Docker disebut sebagai opsi (Lab (baca)).
// Odoo tidak dijalankan: addon solusi dibaca dengan ast/ElementTree dan dicocokkan dengan perilaku 19.0 yang dicek ke
// source saat menulis (tiket 14) dan disitasi di lesson.
// Aturan umum (kicker track, script dari ../../assets/, nav ke tetangga, blok <pre> ≤ 20 baris) diuji track.test.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { draw, seededRandom } = require("../../assets/bank.js");
const { ROOT, assertCitesNumbered } = require("../helpers.js");
const { od, outputBlocks, labLinks, decode } = require("./_module.js");

const NUM = "0051";
const FILE = "0051-capstone-armada-pengiriman.html";
const PREV_FILE = "0050-review-report-testing-produksi.html";
const KICKER = '<div class="kicker">Lesson 0051 · Odoo · Capstone · ±60 menit + lab baca · pengecualian durasi</div>';
const TIMER = '<div class="timer" data-segments="Baca brief:5,Desain di kertas:30,Nilai diri:10,Walkthrough:15"></div>';
const KASUS = ["0046", "0047", "0048", "0049"];
const ADDON = "sinar_delivery_trip";
const LAB = path.join(ROOT, "odoo", "lab");
const SOLUSI = path.join(LAB, "capstone-solusi");
// Enam bagian latihan desain (spec, baris Capstone), dipakai sebagai <h3> di latihan dan di walkthrough.
const PARTS = ["Model", "Field", "Method yang di-override", "View", "Security", "Rencana test"];
const HEADS = ["<h2>1. Brief klien", "<h2>2. Latihan desain di kertas", "<h2>3. Checklist penilaian",
  "<h2>4. Walkthrough solusi", "<h2>5. Di lapangan", "<h2>6. Uji modul Kasus nyata"];

const html = () => od.read(`lessons/${FILE}`);
const between = (s, from, to) => {
  const a = s.indexOf(from);
  const b = to ? s.indexOf(to, a + 1) : s.length;
  return a < 0 || b < 0 ? "" : s.slice(a, b);
};
const hasPython = !spawnSync("python3", ["--version"]).error;
const skip = !hasPython && "python3 tidak ada";

// --- Index, nav, kicker --------------------------------------------------------------------------------------------

test("0051 is listed as tersedia, closes the nav chain after Review 6, and 0050 links forward to it", () => {
  od.assertListedAsTersedia({ [NUM]: { file: FILE } });
  const nav = (html().match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.deepEqual([...nav.matchAll(/<a href="([^"]+)"/g)].map(m => m[1]), [PREV_FILE]);
  assert.match(nav, /<span class="disabled">\(lesson terakhir\) →<\/span>/);
  const prevNav = (od.read(`lessons/${PREV_FILE}`).match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.ok(prevNav.includes(`<a href="${FILE}" rel="next">`), "0050 belum menautkan 0051");
  assert.doesNotMatch(od.read("index.html"), /<li class="segera[^"]*"><span class="num">\d{4}<\/span>/, "semua lesson track sudah tersedia");
});

test("0051: duration-exception kicker, timer, one win, numbered cites, no question bank of its own", () => {
  const h = html();
  assert.ok(h.includes(KICKER), `kicker harus ${KICKER}`);
  assert.ok(h.includes(TIMER), "timer 4 segmen");
  assert.ok(h.includes('<script src="../../assets/timer.js"></script>'));
  assert.equal((h.match(/<div class="win">/g) || []).length, 1);
  assertCitesNumbered(h, NUM);
  assert.ok(!fs.existsSync(path.join(ROOT, "odoo", "assets", "questions", `${NUM}.js`)), "capstone tanpa bank soal sendiri");
  assert.doesNotMatch(h, /data-bank-lesson=/, "capstone tidak merender kuis lesson");
});

test("0051 sections: brief → latihan desain → checklist → walkthrough → Di lapangan → uji Kasus nyata → Lab (baca)", () => {
  const h = html();
  const at = [...HEADS, "<h2>Lab (baca)"].map(x => h.indexOf(x));
  at.forEach((i, k) => assert.ok(i > 0, `butuh ${[...HEADS, "<h2>Lab (baca)"][k]}`));
  assert.deepEqual([...at].sort((a, b) => a - b), at, "urutan bagian");
  assert.match(between(h, HEADS[4], HEADS[5]), /<strong>Di lapangan/);
});

// --- Brief ---------------------------------------------------------------------------------------------------------

// Spec: capstone-brief.md "juga dirender di lesson capstone". Kebutuhan bernomor K1..Kn di brief = di lesson.
const briefNeeds = md => [...md.matchAll(/^- \*\*(K\d+)\.\*\* (.+)$/gm)].map(m => ({ id: m[1], text: m[2] }));
const mdInline = s => s.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");

test("capstone-brief.md is a fictional client brief whose numbered needs are all rendered in section 1", () => {
  const md = fs.readFileSync(path.join(LAB, "capstone-brief.md"), "utf8");
  assert.match(md, /fiktif/);
  const needs = briefNeeds(md);
  assert.ok(needs.length >= 8, `brief butuh >= 8 kebutuhan bernomor, ada ${needs.length}`);
  assert.deepEqual(needs.map(n => n.id), needs.map((_, i) => `K${i + 1}`));
  const brief = decode(between(html(), HEADS[0], HEADS[1])).replace(/\s+/g, " ");
  needs.forEach(({ id, text }) =>
    assert.ok(brief.includes(`${id}. ${mdInline(text)}`), `lesson belum merender ${id} persis seperti di brief`));
  assert.match(brief, /fiktif/);
  // Brief spec: modul baru + kustomisasi Sales/Inventory + security + report + test.
  ["sales order", "delivery order", "hak akses", "PDF", "test"].forEach(k =>
    assert.ok(md.toLowerCase().includes(k.toLowerCase()), `brief belum menyebut ${k}`));
  assert.match(html(), /href="\.\.\/lab\/capstone-brief\.md"/);
});

// --- Latihan desain + checklist ------------------------------------------------------------------------------------

test("0051 design exercise asks for the six design parts on paper, without opening the solution", () => {
  const ex = between(html(), HEADS[1], HEADS[2]);
  PARTS.forEach(p => assert.ok(ex.includes(`<h3>${p}</h3>`), `latihan desain belum meminta bagian ${p}`));
  assert.match(ex, /kertas/);
  assert.match(ex, /capstone-solusi/, "latihan menyebut solusi ada terpisah (jangan dibuka dulu)");
});

test("0051 checklist scores two points per design part with a stated pass rule", () => {
  const cl = between(html(), HEADS[2], HEADS[3]);
  const items = [...cl.matchAll(/<li data-part="([^"]+)">/g)].map(m => m[1]);
  assert.equal(items.length, 12, "12 poin checklist");
  PARTS.forEach(p => assert.equal(items.filter(x => x === p).length, 2, `2 poin untuk ${p}`));
  assert.match(cl, /Lulus kalau minimal 8 dari 12 poin, dan setiap bagian minimal 1 poin\./);
});

// --- Walkthrough ---------------------------------------------------------------------------------------------------

test("0051 walkthrough sits in <details>, covers the six parts, and links solution files that exist", () => {
  const wt = between(html(), HEADS[3], HEADS[4]);
  assert.match(wt, /<details>\s*<summary>[^<]*walkthrough solusi[^<]*<\/summary>/i);
  const inside = between(wt, "<details>", "</details>");
  PARTS.forEach(p => assert.ok(inside.includes(`<h3>${p}</h3>`), `walkthrough belum membahas ${p}`));
  assert.match(inside, /<pre><code>/);
  assert.ok((inside.match(/<strong>Ditolak:/g) || []).length >= 2, "walkthrough menjelaskan >= 2 alternatif yang ditolak");
  const links = labLinks(html());
  assert.ok(links.some(l => l.startsWith(`../lab/capstone-solusi/${ADDON}/`)));
  links.forEach(l => assert.ok(fs.existsSync(path.join(ROOT, "odoo", "lessons", l)), `${l} tidak ada`));
  // Setiap file Python/XML solusi ditautkan dari walkthrough atau lab, supaya bisa dibaca utuh.
  const files = [];
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e =>
    e.isDirectory() ? walk(path.join(d, e.name)) : files.push(path.relative(path.join(ROOT, "odoo", "lessons"), path.join(d, e.name))));
  walk(path.join(SOLUSI, ADDON));
  files.filter(f => /\.(py|xml|csv)$/.test(f) && !/__init__\.py$/.test(f)).forEach(f =>
    assert.ok(links.includes(f), `${f} belum ditautkan dari lesson`));
});

test("0051: sample outputs are labelled ilustrasi; the Lab (baca) runs the solution with SNAPSHOT=capstone-solusi", () => {
  const h = html();
  outputBlocks(h).forEach(({ label }, i) => assert.match(label || "", /ilustrasi/, `output #${i + 1} butuh label ilustrasi`));
  const lab = h.slice(h.indexOf("<h2>Lab (baca)"));
  ["SNAPSHOT=capstone-solusi", "docker compose run --rm odoo", `-i ${ADDON}`, `--test-tags /${ADDON}`, "opsional"].forEach(k =>
    assert.ok(lab.includes(k), `Lab (baca) belum memuat ${k}`));
});

// --- Uji modul Kasus nyata (seam penguasaan) -----------------------------------------------------------------------

test("0051 tests module Kasus nyata with one review block over 0046–0049: one quiz per topic, three orals", () => {
  const h = html();
  const tags = h.match(/<div class="review"[^>]*>/g) || [];
  assert.equal(tags.length, 1);
  const attr = n => (tags[0].match(new RegExp(`data-${n}="([^"]*)"`)) || [])[1];
  assert.deepEqual(attr("lessons").split(","), KASUS);
  assert.equal(attr("topics"), "");
  const scripts = [...h.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  const banks = scripts.filter(s => s.startsWith("../assets/questions/"));
  assert.deepEqual(banks, KASUS.map(n => `../assets/questions/${n}.js`));
  const at = s => scripts.indexOf(s);
  banks.forEach(b => assert.ok(at(b) > at("../../assets/bank.js") && at(b) < at("../../assets/review.js")));
  assert.ok(at("../../assets/reader.js") === scripts.length - 1, "reader.js terakhir");
  const pool = od.loadLesson(...KASUS).select({ lessons: KASUS, topics: [] });
  pool.forEach(q => assert.match(q.topic, /^kasus-/));
  const mcTopics = new Set(pool.filter(q => q.type === "mc").map(q => q.topic));
  assert.equal(Number(attr("mc")), mcTopics.size);
  assert.equal(Number(attr("oral")), 3);
  for (let seed = 1; seed <= 10; seed++) {
    const drawn = draw(pool, { mc: mcTopics.size, oral: 3 }, seededRandom(seed)).filter(q => q.type === "mc").map(q => q.topic);
    assert.deepEqual([...new Set(drawn)].sort(), [...mcTopics].sort(), `seed ${seed}`);
  }
});

test("0051 states the pass rule and how Kasus nyata results become learning records", () => {
  const h = html();
  ["minimal 2/3 poin checklist", "Kuis lulus, lisan belum diuji", "laporkan hasilnya ke agent", "learning record",
    "odoo/learning-records/", "odoo/NOTES.md", "Topik lemah Odoo 0051", "Hasil capstone 0051"].forEach(k =>
    assert.ok(h.includes(k), `0051 belum memuat "${k}"`));
});

// --- Addon solusi ----------------------------------------------------------------------------------------------------

const PARSE = `
import ast, csv, json, sys, pathlib
import xml.etree.ElementTree as ET
addon = pathlib.Path(sys.argv[1])
def lit(x):
    try: return ast.literal_eval(x)
    except Exception: return ast.unparse(x)
manifest = ast.literal_eval((addon / "__manifest__.py").read_text())
classes = []
for f in sorted(addon.rglob("*.py")):
    if f.name == "__manifest__.py":
        continue
    src = f.read_text()
    for node in ast.parse(src).body:
        if not isinstance(node, ast.ClassDef):
            continue
        attrs, flds, methods = {}, {}, {}
        for st in node.body:
            if isinstance(st, ast.FunctionDef):
                methods[st.name] = {"decorators": [ast.unparse(d) for d in st.decorator_list],
                                    "src": ast.get_source_segment(src, st)}
            elif isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name):
                name, v = st.targets[0].id, st.value
                if isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "fields":
                    flds[name] = {"type": v.func.attr, "args": [lit(a) for a in v.args],
                                  "kwargs": {k.arg: lit(k.value) for k in v.keywords}}
                elif isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "models":
                    attrs[name] = {"call": v.func.attr, "args": [lit(a) for a in v.args]}
                elif name.startswith("_"):
                    attrs[name] = lit(v)
        attrs.update(fields=flds, methods=methods, file=str(f.relative_to(addon)), cls=node.name,
                     bases=[ast.unparse(b) for b in node.bases])
        classes.append(attrs)
data, acl = [], []
for rel in manifest.get("data", []):
    p = addon / rel
    entry = {"file": rel, "exists": p.exists()}
    if p.exists() and rel.endswith(".xml"):
        root = ET.parse(p).getroot()
        recs, tpls, menus = [], [], []
        for el in root.iter("record"):
            fields_ = {}
            for fld in el.findall("field"):
                if fld.get("name") == "arch":
                    fields_["arch"] = "".join(ET.tostring(c, encoding="unicode") for c in fld)
                else:
                    fields_[fld.get("name")] = fld.get("ref") or fld.get("eval") or (fld.text or "").strip()
            recs.append({"id": el.get("id"), "model": el.get("model"), "fields": fields_})
        for el in root.iter("template"):
            tpls.append({"id": el.get("id"), "arch": "".join(ET.tostring(c, encoding="unicode") for c in el)})
        for el in root.iter("menuitem"):
            menus.append(dict(el.attrib))
        noupdate = [el.get("id") for d in root.iter("data") if d.get("noupdate") == "1" for el in d.iter("record")]
        entry.update(records=recs, templates=tpls, menus=menus, noupdate=noupdate)
    if p.exists() and rel.endswith(".csv"):
        acl = list(csv.DictReader(p.open()))
    data.append(entry)
tests_init = addon / "tests" / "__init__.py"
tests = sorted(p.name for p in (addon / "tests").glob("test_*.py")) if (addon / "tests").exists() else []
print(json.dumps({"manifest": manifest, "classes": classes, "data": data, "acl": acl, "tests": tests,
                  "tests_init": tests_init.read_text() if tests_init.exists() else None}))
`;
let parsed;
const addon = () => {
  if (!parsed) {
    const r = spawnSync("python3", ["-I", "-c", PARSE, path.join(SOLUSI, ADDON)], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    parsed = JSON.parse(r.stdout);
  }
  return parsed;
};
const cls = name => {
  const c = addon().classes.find(x => x._name === name || (x._inherit === name && !x._name));
  assert.ok(c, `kelas ${name} belum ada`);
  return c;
};
const unquote = s => s.replace(/&quot;/g, '"').replace(/&apos;/g, "'");
const records = () => addon().data.flatMap(d => (d.records || []).map(r => ({ ...r, file: d.file })));
const rec = id => {
  const r = records().find(x => x.id === id);
  assert.ok(r, `record ${id} belum ada`);
  return { ...r, arch: unquote(r.fields.arch || "") };
};
const testSrc = () => addon().classes.filter(c => c.file.startsWith("tests/"))
  .map(c => Object.values(c.methods).map(m => m.src).join("\n")).join("\n");

// Keputusan tiket 13 dipakai lagi: addon solusi hanya bergantung pada addon standar, jadi SNAPSHOT=capstone-solusi cukup.
test("capstone-solusi/ holds one standalone addon depending only on standard addons", { skip }, () => {
  assert.deepEqual(fs.readdirSync(SOLUSI).filter(f => !f.startsWith(".")), [ADDON]);
  const { manifest, data } = addon();
  assert.equal(manifest.version, "19.0.1.0.0");
  assert.equal(manifest.license, "LGPL-3");
  assert.deepEqual(manifest.depends, ["sale_stock"]);
  data.forEach(d => assert.ok(d.exists, `${d.file} ada di manifest tapi file-nya tidak ada`));
  const order = manifest.data;
  assert.ok(order.indexOf("security/sinar_delivery_trip_security.xml") < order.indexOf("security/ir.model.access.csv"),
    "group dimuat sebelum ACL yang mereferensikannya");
});

test("model: sinar.delivery.vehicle with capacity, company, archiving, and a unique plate per company", { skip }, () => {
  const v = cls("sinar.delivery.vehicle");
  ["name", "license_plate", "capacity_kg", "company_id", "active"].forEach(f => assert.ok(v.fields[f], `vehicle.${f}`));
  assert.equal(v.fields.capacity_kg.type, "Float");
  assert.equal(v.fields.active.kwargs.default, true);
  const uniq = Object.values(v).find(x => x && x.call === "Constraint");
  assert.ok(uniq, "models.Constraint");
  assert.equal(uniq.args[0], "UNIQUE(license_plate, company_id)");
});

test("model: sinar.delivery.trip with sequence name, states, pickings, weight vs capacity", { skip }, () => {
  const t = cls("sinar.delivery.trip");
  ["name", "date", "vehicle_id", "driver_id", "company_id", "picking_ids", "state", "total_weight"].forEach(f =>
    assert.ok(t.fields[f], `trip.${f}`));
  assert.equal(t._check_company_auto, true);
  assert.equal(t.fields.vehicle_id.kwargs.check_company, true);
  assert.deepEqual(t.fields.picking_ids.args, ["stock.picking", "trip_id"]);
  assert.equal(t.fields.driver_id.args[0], "res.partner");
  assert.deepEqual(t.fields.state.args[0].map(([k]) => k), ["draft", "departed", "done"]);
  const create = t.methods.create;
  assert.ok(create.decorators.includes("api.model_create_multi"));
  assert.match(create.src, /next_by_code\('sinar\.delivery\.trip'\)/);
  const weight = t.methods[t.fields.total_weight.kwargs.compute];
  assert.match(weight.decorators.join(), /picking_ids\.move_ids\.product_qty/);
  assert.match(weight.src, /product_id\.weight/);
  const cap = Object.values(t.methods).find(m => m.decorators.some(d => d.startsWith("api.constrains")));
  assert.ok(cap, "@api.constrains kapasitas di trip");
  assert.match(cap.decorators.join(), /'vehicle_id'/);
  assert.match(cap.src, /raise ValidationError/);
  const del = Object.values(t.methods).find(m => m.decorators.includes("api.ondelete(at_uninstall=False)"));
  assert.ok(del, "@api.ondelete: hanya trip draft yang boleh dihapus");
});

test("model: trip departs only with ready deliveries and is done only when they are done", { skip }, () => {
  const t = cls("sinar.delivery.trip");
  assert.match(t.methods.action_depart.src, /'assigned'/);
  assert.match(t.methods.action_depart.src, /raise UserError/);
  assert.match(t.methods.action_depart.src, /_check_capacity\(\)/, "kapasitas dicek ulang saat berangkat");
  assert.match(t.methods.action_done.src, /'done'/);
  assert.match(t.methods.action_done.src, /raise UserError/);
});

test("Sales: delivery method on sale.order, copied to its pickings, and a smart button to the trips", { skip }, () => {
  const so = cls("sale.order");
  const m = so.fields.sinar_delivery_method;
  assert.equal(m.type, "Selection");
  assert.equal(m.kwargs.default, "customer", "default netral: alur pengiriman lama dan test addon lain tidak berubah");
  assert.ok(so.methods.action_view_sinar_trips);
  assert.ok(so.fields.sinar_trip_count);
  const p = cls("stock.picking");
  assert.equal(p.fields.sinar_delivery_method.kwargs.related, "sale_id.sinar_delivery_method");
  assert.equal(p.fields.sinar_delivery_method.kwargs.store, true);
  assert.equal(p.fields.trip_id.kwargs.copy, false, "backorder (copy) tidak ikut trip lama");
});

test("Inventory: fleet deliveries cannot be done before their trip departs (hook in stock.picking._action_done)", { skip }, () => {
  const p = cls("stock.picking");
  const done = p.methods._action_done;
  assert.ok(done, "override _action_done");
  assert.match(done.src, /picking_type_code == 'outgoing'/);
  assert.match(done.src, /'fleet'/);
  assert.match(done.src, /'departed'/);
  assert.match(done.src, /raise UserError/);
  assert.ok(done.src.indexOf("raise UserError") < done.src.indexOf("super()._action_done()"), "cek sebelum super");
  assert.ok(!p.methods.button_validate, "button_validate tidak di-override");
  const c = Object.values(p.methods).find(x => x.decorators.some(d => d.startsWith("api.constrains")));
  assert.ok(c && c.decorators.join().includes("'trip_id'"), "constraint sisi picking: trip_id hanya untuk delivery armada + cek kapasitas");
  assert.match(c.src, /_check_capacity\(\)/);
});

// XPath dicek ke source 19.0: stock/views/stock_picking_views.xml (origin sekali di view_picking_form dan vpicktree),
// sale/views/sale_order_views.xml (div button_box, group sale_shipping).
test("View: trip form/list/search, menus, and extensions of the picking and sale order forms at verified anchors", { skip }, () => {
  const form = rec("view_sinar_delivery_trip_form");
  assert.match(form.arch, /<header>/);
  assert.match(form.arch, /name="action_depart"[^>]*type="object"/);
  assert.match(form.arch, /name="action_done"[^>]*type="object"/);
  assert.match(form.arch, /widget="statusbar"/);
  ["view_sinar_delivery_trip_list", "view_sinar_delivery_trip_search", "action_sinar_delivery_trip",
    "view_sinar_delivery_vehicle_list", "action_sinar_delivery_vehicle"].forEach(rec);
  const menus = addon().data.flatMap(d => d.menus || []);
  assert.ok(menus.some(m => m.parent === "stock.menu_stock_warehouse_mgmt" && m.action === "action_sinar_delivery_trip"));
  assert.ok(menus.some(m => m.parent === "stock.menu_warehouse_config" && m.action === "action_sinar_delivery_vehicle"));
  const pf = rec("view_picking_form_delivery_trip");
  assert.equal(pf.fields.inherit_id, "stock.view_picking_form");
  assert.match(pf.arch, /<xpath expr="\/\/field\[@name='origin'\]" position="after">/);
  assert.match(pf.arch, /<field name="trip_id"/);
  const pl = rec("view_picking_list_delivery_trip");
  assert.equal(pl.fields.inherit_id, "stock.vpicktree");
  const so = rec("view_order_form_delivery_trip");
  assert.equal(so.fields.inherit_id, "sale.view_order_form");
  assert.match(so.arch, /<xpath expr="\/\/div\[@name='button_box'\]" position="inside">/);
  assert.match(so.arch, /name="action_view_sinar_trips"/);
  assert.match(so.arch, /<xpath expr="\/\/group\[@name='sale_shipping'\]" position="inside">/);
  assert.match(so.arch, /<field name="sinar_delivery_method"/);
});

test("Security: dispatcher group, per-group ACL, global multi-company rules (noupdate)", { skip }, () => {
  const g = rec("group_sinar_dispatcher");
  assert.equal(g.model, "res.groups");
  assert.match(g.fields.implied_ids, /stock\.group_stock_user/);
  assert.equal(rec(g.fields.privilege_id).model, "res.groups.privilege");
  const acl = addon().acl;
  const row = (model, group) => {
    const r = acl.find(a => a["model_id:id"] === model && a["group_id:id"] === group);
    assert.ok(r, `ACL ${model} ${group}`);
    return ["perm_read", "perm_write", "perm_create", "perm_unlink"].map(k => r[k]).join("");
  };
  assert.equal(row("model_sinar_delivery_trip", "stock.group_stock_user"), "1000");
  assert.equal(row("model_sinar_delivery_trip", "sales_team.group_sale_salesman"), "1000");
  assert.equal(row("model_sinar_delivery_trip", "group_sinar_dispatcher"), "1111");
  assert.equal(row("model_sinar_delivery_vehicle", "stock.group_stock_user"), "1000");
  assert.equal(row("model_sinar_delivery_vehicle", "stock.group_stock_manager"), "1111");
  const noupdate = addon().data.flatMap(d => d.noupdate || []);
  ["sinar_delivery_trip_comp_rule", "sinar_delivery_vehicle_comp_rule"].forEach(id => {
    const r = rec(id);
    assert.equal(r.model, "ir.rule");
    assert.equal(r.fields.domain_force, "[('company_id', 'in', company_ids)]");
    assert.ok(!r.fields.groups, `${id}: rule global (tanpa groups)`);
    assert.ok(noupdate.includes(id), `${id}: di dalam <data noupdate="1">`);
  });
});

test("Report and sequence: surat jalan PDF per trip, numbered by an ir.sequence (noupdate)", { skip }, () => {
  const a = rec("action_report_delivery_trip");
  assert.equal(a.model, "ir.actions.report");
  assert.equal(a.fields.report_type, "qweb-pdf");
  assert.equal(a.fields.report_name, `${ADDON}.report_delivery_trip`);
  assert.equal(a.fields.binding_model_id, "model_sinar_delivery_trip");
  const tpls = addon().data.flatMap(d => d.templates || []);
  const main = tpls.find(t => t.id === "report_delivery_trip");
  const doc = tpls.find(t => t.id === "report_delivery_trip_document");
  assert.ok(main && doc);
  assert.match(main.arch, /web\.html_container/);
  assert.match(doc.arch, /web\.external_layout/);
  ["doc.vehicle_id", "doc.driver_id", "picking.partner_id", "move.product_id", "move.product_uom_qty"].forEach(k =>
    assert.ok(doc.arch.includes(k), `surat jalan belum mencetak ${k}`));
  const seq = rec("seq_sinar_delivery_trip");
  assert.equal(seq.model, "ir.sequence");
  assert.equal(seq.fields.code, "sinar.delivery.trip");
  assert.ok(addon().data.flatMap(d => d.noupdate || []).includes("seq_sinar_delivery_trip"));
});

test("Tests: imported from tests/__init__.py, cover K3–K5, access rights and the report, without commit", { skip }, () => {
  const { tests, tests_init } = addon();
  assert.ok(tests.length >= 1);
  tests.forEach(t => assert.match(tests_init, new RegExp(`from \\. import ${t.replace(/\.py$/, "")}\\b`)));
  const classes = addon().classes.filter(c => c.file.startsWith("tests/"));
  classes.forEach(c => assert.ok(c.bases.some(b => /TransactionCase/.test(b))));
  assert.ok(classes.flatMap(c => Object.keys(c.methods)).filter(m => m.startsWith("test_")).length >= 6);
  const src = testSrc();
  assert.doesNotMatch(src, /\.commit\(|\.rollback\(/);
  assert.match(src, /assertRaises\(ValidationError\)/);
  assert.match(src, /assertRaises\(UserError\)[\s\S]*action_depart\(\)/);
  assert.match(src, /assertRaises\(UserError\):\s*self\._validate\(/, "validasi delivery armada sebelum trip berangkat ditolak");
  assert.match(src, /def _validate\([\s\S]*button_validate\(\)/);
  assert.match(src, /assertRaises\(AccessError\)/);
  assert.match(src, /new_test_user\(/);
  assert.match(src, /_render_qweb_html\(\s*'sinar_delivery_trip\.action_report_delivery_trip'/);
});

// --- Dokumen track ----------------------------------------------------------------------------------------------------

test("ROADMAP, GLOSSARY, NOTES and the lab README describe the finished capstone", () => {
  const roadmap = od.read("ROADMAP.md");
  assert.match(roadmap, /\| Capstone \| 0051 \|[^\n]*pengecualian durasi[^\n]*/i);
  assert.match(roadmap, new RegExp(ADDON));
  const glossary = od.section("GLOSSARY.md", "## Capstone");
  ["capstone-brief.md", "capstone-solusi", ADDON].forEach(k => assert.ok(glossary.includes(k), `GLOSSARY Capstone: ${k}`));
  const readme = fs.readFileSync(path.join(LAB, "README.md"), "utf8");
  const row = readme.split("\n").find(l => l.startsWith("| `capstone-brief.md`"));
  assert.ok(row && row.includes("SNAPSHOT=capstone-solusi") && row.includes(ADDON), "README: baris capstone");
  assert.doesNotMatch(readme, /`m12-…\/`/, "README tidak lagi menjanjikan snapshot m12+");
  assert.match(od.read("NOTES.md"), /capstone/i);
});
