/*
 * Alat baca cepat untuk halaman lesson dan reference (ADR 0003): tombol "Aa" + panel, bar mini,
 * preferensi global di localStorage, pintasan keyboard, dan navigasi lesson dengan ←/→.
 *
 * Markup: cukup satu tag tepat sebelum </body> (path relatif sesuai halaman):
 *   <script src="../../assets/reader.js"></script>
 *
 * Berkas ini dibagi per bagian supaya pacer + fiksasi (issue 02) dan TTS (issue 03) bisa ditulis
 * paralel tanpa saling bentrok. Setiap fitur punya dua bagian sendiri: logic murni (diekspor untuk
 * `node --test`) dan DOM (fungsi install*(reader)). Titik sambungnya ada di objek `reader` yang
 * dibuat createReader(): preferensi, aksi pintasan, mode bar mini, slot panel, toast.
 * Logic murni inti diuji di tests/shared/reader.test.js lewat require().
 */
(function (root) {
  "use strict";

  // ==================== INTI: logic murni (issue 01) ====================
  const PREF_RANGES = {
    fixN: { min: 2, max: 4, step: 1, def: 3 },
    wpm: { min: 150, max: 800, step: 25, def: 300 },
    rate: { min: 0.75, max: 2, step: 0.25, def: 1.5 },
  };

  // Angka (atau string angka) -> dijepit ke rentang dan dibulatkan ke langkah; selain itu default.
  function clampStep(value, { min, max, step, def }) {
    const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
    if (typeof n !== "number" || !Number.isFinite(n)) return def;
    const snapped = min + Math.round((Math.min(max, Math.max(min, n)) - min) / step) * step;
    return Math.min(max, Math.round(snapped * 100) / 100);
  }

  function normalizePrefs(raw) {
    const r = raw && typeof raw === "object" ? raw : {};
    return {
      guide: typeof r.guide === "boolean" ? r.guide : true,   // saklar induk garis bantu (G)
      fix: typeof r.fix === "boolean" ? r.fix : true,         // garis fiksasi (D)
      fixN: clampStep(r.fixN, PREF_RANGES.fixN),              // jumlah bagian kolom
      wpm: clampStep(r.wpm, PREF_RANGES.wpm),                 // kecepatan pacer
      rate: clampStep(r.rate, PREF_RANGES.rate),              // kecepatan TTS
      voice: typeof r.voice === "string" && r.voice ? r.voice : null, // voiceURI suara id-ID pilihan
    };
  }

  const PREFS_KEY = "alat-baca:prefs";

  // `storage` adalah localStorage atau null; aksesnya bisa melempar (mode privat, kebijakan file://).
  function loadPrefs(storage) {
    try {
      const raw = storage && storage.getItem(PREFS_KEY);
      return normalizePrefs(raw ? JSON.parse(raw) : null);
    } catch (e) {
      return normalizePrefs(null);
    }
  }

  function savePrefs(storage, prefs) {
    try {
      if (storage) storage.setItem(PREFS_KEY, JSON.stringify(normalizePrefs(prefs)));
    } catch (e) { /* tanpa penyimpanan: preferensi hanya bertahan di halaman ini */ }
  }

  // Satu langkah naik (dir 1) / turun (dir -1) untuk "rate" (TTS) atau "wpm" (pacer).
  function bumpSpeed(prefs, dir, speedKey) {
    const range = speedKey === "rate" || speedKey === "wpm" ? PREF_RANGES[speedKey] : null;
    if (!range) return prefs;
    return { ...prefs, [speedKey]: clampStep(prefs[speedKey] + dir * range.step, range) };
  }

  // Tombol -> nama aksi. Huruf dicocokkan tanpa peduli huruf besar (Caps Lock).
  const KEY_ACTIONS = {
    g: "guide", p: "pacer", d: "fix", k: "tts", j: "ttsPrev", l: "ttsNext",
    "[": "slower", "]": "faster", arrowleft: "prevLesson", arrowright: "nextLesson",
  };

  // `k` adalah deskriptor keydown: { key, altKey, ctrlKey, metaKey, shiftKey, inEditable, inHScroll }.
  function keyAction(k) {
    if (!k || k.altKey || k.ctrlKey || k.metaKey || k.shiftKey || k.inEditable) return null;
    const action = KEY_ACTIONS[String(k.key).toLowerCase()] || null;
    if (k.inHScroll && (action === "prevLesson" || action === "nextLesson")) return null;
    return action;
  }

  // `links`: deskriptor tautan di nav.lesson-nav, [{ rel, href }]. `dir`: "prev" | "next".
  function lessonTarget(links, dir) {
    const hit = (links || []).find(l => String(l.rel || "").split(/\s+/).includes(dir));
    return hit ? hit.href : null;
  }

  const coreLogic = { PREFS_KEY, normalizePrefs, loadPrefs, savePrefs, bumpSpeed, keyAction, lessonTarget };

  // ==================== PACER + FIKSASI: logic murni (issue 02) ====================
  // Tulis fungsi murni pacer di sini dan daftarkan di objek ini (diuji di tests/shared/reader-pacer.test.js).
  const pacerLogic = {};

  // ==================== TTS: logic murni (issue 03) ====================
  // Tulis fungsi murni TTS di sini dan daftarkan di objek ini (diuji di tests/shared/reader-tts.test.js).
  //
  // Segmentasi bekerja pada pohon ringan yang dibangun sisi DOM dari <main>:
  //   elemen = { tag, classes?, open?, label?, ref?, children?: [elemen | string] }
  // `ref` dibawa apa adanya ke hasil (sisi DOM mengisinya dengan elemen aslinya).
  const TTS_READ = new Set(["h1", "h2", "h3", "p", "li", "summary", "figcaption", "blockquote"]);

  const ttsText = s => s.replace(/\s+/g, " ").trim();

  // Elemen yang bukan teks inline: kalau ada di dalam p/li, dibaca sebagai segmen sendiri (atau dilewati).
  const TTS_BLOCK = new Set([...TTS_READ, "ul", "ol", "dl", "div", "section", "article", "aside", "header",
    "footer", "blockquote", "figure", "table", "details", "pre", "svg", "nav"]);
  const ttsIsBlock = node => typeof node !== "string" && (TTS_BLOCK.has(node.tag) || ttsSkipped(node));

  // Teks inline sebuah blok: anak blok dan angka sitasi tidak ikut.
  function ttsInline(node) {
    return (node.children || []).map(c => {
      if (typeof c === "string") return c;
      if (ttsIsBlock(c) || (c.tag === "sup" && hasClass(c, "cite"))) return "";
      if (c.tag === "br") return " ";
      return ttsInline(c);
    }).join("");
  }

  const TTS_SKIP_TAGS = new Set(["pre", "nav", "script", "style", "template"]);
  const TTS_SKIP_CLASSES = ["quiz", "order", "timer", "rd-ui"];
  const hasClass = (node, c) => (node.classes || []).includes(c);
  const ttsSkipped = node => TTS_SKIP_TAGS.has(node.tag) || TTS_SKIP_CLASSES.some(c => hasClass(node, c));

  const ttsElems = (node, tag) => (node.children || []).filter(c => typeof c !== "string" && c.tag === tag);
  const ttsCells = tr => (tr.children || []).filter(c => c.tag === "td" || c.tag === "th").map(c => ttsText(ttsInline(c)));

  // Satu segmen per baris isi: "header: nilai" per sel, sel kosong dilewati.
  function ttsTable(table, out) {
    const head = ttsElems(table, "thead").flatMap(s => ttsElems(s, "tr"));
    const rows = [...ttsElems(table, "tr"), ...["tbody", "tfoot"].flatMap(t => ttsElems(table, t).flatMap(s => ttsElems(s, "tr")))];
    if (!head.length && rows.length && (rows[0].children || []).every(c => typeof c === "string" || c.tag === "th")) {
      head.push(rows.shift());
    }
    const headers = head.length ? ttsCells(head[head.length - 1]) : [];
    rows.forEach(tr => {
      const text = ttsCells(tr)
        .map((v, i) => (v ? (headers[i] ? `${headers[i]}: ${v}` : v) : ""))
        .filter(Boolean).join(". ");
      if (text) out.push({ ref: tr.ref, text });
    });
  }

  // Baris transkrip: "Nama: ucapan" (nama dari span.speaker).
  function ttsTranscriptLine(node) {
    const speaker = (node.children || []).find(c => typeof c !== "string" && hasClass(c, "speaker"));
    if (!speaker) return ttsText(ttsInline(node));
    const who = ttsText(ttsInline(speaker));
    const said = ttsText(ttsInline({ children: node.children.filter(c => c !== speaker) }));
    return who && said ? `${who}: ${said}` : who || said;
  }

  function ttsWalk(node, out, inTranscript) {
    if (typeof node === "string" || ttsSkipped(node)) return;
    if (node.tag === "table") return ttsTable(node, out);
    if (node.tag === "svg") {
      const label = hasClass(node, "diagram") && ttsText(node.label || "");
      if (label) out.push({ ref: node.ref, text: `Diagram: ${label}` });
      return;
    }
    if (node.tag === "details" && !node.open) {
      (node.children || []).filter(c => c.tag === "summary").forEach(c => ttsWalk(c, out, inTranscript));
      return;
    }
    const kids = inTranscript || hasClass(node, "transcript");
    if (TTS_READ.has(node.tag)) {
      const text = kids && hasClass(node, "line") ? ttsTranscriptLine(node) : ttsText(ttsInline(node));
      if (text) out.push({ ref: node.ref, text });
      (node.children || []).filter(ttsIsBlock).forEach(c => ttsWalk(c, out, kids));
      return;
    }
    (node.children || []).forEach(c => ttsWalk(c, out, kids));
  }

  // Pohon <main> -> [{ ref, text }], satu per utterance, urut dokumen.
  function ttsSegments(tree) {
    const out = [];
    if (tree) ttsWalk(tree, out);
    return out;
  }

  const TTS_READ_LINE = 0.35; // garis baca, sama dengan pacer

  // `rects`: [{ top, bottom }] tiap segmen dalam koordinat viewport. Blok pertama yang mencapai garis
  // baca; kalau semua blok sudah lewat, blok terakhir; tanpa blok -1. Halaman belum digulir
  // (`scrollY` 0): dari blok pertama, supaya judul dan pembuka tidak terlewat.
  function ttsStartIndex(rects, viewportH, scrollY) {
    if (scrollY <= 0 && rects.length) return 0;
    const y = viewportH * TTS_READ_LINE;
    const i = rects.findIndex(r => r.bottom >= y);
    return i >= 0 ? i : rects.length - 1;
  }

  // Jarak gulir (px, positif = ke bawah) supaya blok yang dibaca terlihat: 0 selama tepi atasnya di
  // 10-70% viewport, selain itu tepi atas dibawa ke 20%.
  function ttsScrollDelta(rect, viewportH) {
    if (rect.top >= viewportH * 0.1 && rect.top <= viewportH * 0.7) return 0;
    return Math.round(rect.top - viewportH * 0.2);
  }

  // `voices`: hasil speechSynthesis.getVoices(); `savedURI`: prefs.voice. Hanya suara bahasa Indonesia;
  // pilihan = yang tersimpan, kalau tidak ada: bawaan perangkat, lalu yang pertama.
  function ttsVoices(voices, savedURI) {
    const list = (voices || []).filter(v => /^id([-_]|$)/i.test(String(v.lang || "")));
    const selected = list.find(v => v.voiceURI === savedURI) || list.find(v => v.default) || list[0] || null;
    return { list, selected };
  }

  const ttsLogic = { ttsSegments, ttsStartIndex, ttsScrollDelta, ttsVoices };

  // ==================== ekspor ====================
  const api = Object.assign({}, coreLogic, pacerLogic, ttsLogic);
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }
  root.AlatBaca = api;

  // ==================== INTI: DOM (issue 01) ====================
  /*
   * createReader() membangun UI bersama dan mengembalikan objek `reader`, satu-satunya titik sambung
   * untuk installPacer/installTts:
   *   reader.main                 elemen <main>
   *   reader.prefs()              salinan preferensi saat ini
   *   reader.setPrefs(patch)      normalisasi + simpan + sinkron panel + panggil pendengar onPrefs
   *   reader.onPrefs(fn)          fn(prefs, prev) setiap kali preferensi berubah
   *   reader.on(action, fn)       isi/ganti aksi: "pacer", "tts", "ttsPrev", "ttsNext" (juga bisa
   *                               mengganti bawaan "guide", "fix", "slower", "faster")
   *   reader.run(action)          jalankan aksi (dipakai tombol panel / bar mini); false kalau kosong
   *   reader.registerMode(name, mode)  daftarkan mode bar mini (lihat MODE di bawah)
   *   reader.activate(name)       panggil saat mode `name` mulai jalan: mode lain di-pause()
   *   reader.refresh()            gambar ulang bar mini (panggil setelah state mode berubah)
   *   reader.panel.guide / .tts   slot kosong di bagian panel untuk kontrol milik fitur
   *   reader.panel.sections.guide / .tts   seluruh bagian panel (mis. untuk disembunyikan)
   *   reader.toast(msg)           pesan singkat di atas layar
   *   reader.reducedMotion        true kalau prefers-reduced-motion: reduce
   * MODE: { label, priority, speedKey: "wpm"|"rate", isActive(), isPlaying(), toggle(), close(),
   *         pause(), prev?(), next?() }. Bar mini menampilkan mode aktif dengan priority tertinggi;
   *         [ / ] dan − / + mengubah speedKey mode itu (tanpa mode aktif: wpm).
   * Semua elemen yang dibuat fitur diberi class "rd-ui" supaya ikut disembunyikan saat dicetak.
   */
  function createReader(main) {
    let prefs = loadPrefs(safeStorage());
    const prefListeners = [];
    const actions = {};
    const modes = {};
    const reducedMotion = !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const el = (tag, cls, html) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (html != null) n.innerHTML = html;
      return n;
    };

    // ---- UI: tombol Aa, panel, bar mini, toast ----
    const fab = el("button", "rd-ui rd-fab", "Aa");
    fab.type = "button";
    fab.title = "Alat baca";
    fab.setAttribute("aria-label", "Alat baca");
    fab.setAttribute("aria-controls", "rd-panel");
    fab.setAttribute("aria-expanded", "false");

    const panel = el("div", "rd-ui rd-panel", `
      <section class="rd-sec" data-sec="guide">
        <h4>Garis bantu</h4>
        <div class="rd-slot"></div>
        <label><input type="checkbox" data-pref="guide"> Aktif <kbd>G</kbd></label>
        <label>WPM <input type="range" data-pref="wpm" min="150" max="800" step="25"> <b data-show="wpm"></b></label>
        <label><input type="checkbox" data-pref="fix"> Garis fiksasi <kbd>D</kbd></label>
        <label>Titik <select data-pref="fixN"><option>2</option><option>3</option><option>4</option></select></label>
      </section>
      <section class="rd-sec" data-sec="tts">
        <h4>Dengarkan</h4>
        <div class="rd-slot"></div>
        <label>Kecepatan <input type="range" data-pref="rate" min="0.75" max="2" step="0.25"> <b data-show="rate"></b></label>
      </section>
      <section class="rd-sec">
        <h4>Pintasan</h4>
        <div class="rd-keys">
          <kbd>G</kbd><span>garis bantu (pacer + fiksasi)</span>
          <kbd>P</kbd><span>jalan / jeda pacer</span>
          <kbd>D</kbd><span>garis fiksasi</span>
          <kbd>K</kbd><span>putar / jeda suara</span>
          <kbd>J</kbd><span>blok sebelumnya (suara)</span>
          <kbd>L</kbd><span>blok berikutnya (suara)</span>
          <kbd>[</kbd><span>lebih lambat (suara aktif: kecepatan suara, selain itu WPM)</span>
          <kbd>]</kbd><span>lebih cepat</span>
          <kbd>←</kbd><span>lesson sebelumnya</span>
          <kbd>→</kbd><span>lesson berikutnya</span>
        </div>
      </section>`);
    panel.id = "rd-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Pengaturan alat baca");

    const mini = el("div", "rd-ui rd-mini", `
      <span class="rd-mode"></span>
      <button type="button" data-mini="prev" title="Blok sebelumnya (J)" aria-label="Blok sebelumnya">⏮</button>
      <button type="button" data-mini="play" title="Jalan / jeda" aria-label="Jalan / jeda">▶</button>
      <button type="button" data-mini="next" title="Blok berikutnya (L)" aria-label="Blok berikutnya">⏭</button>
      <button type="button" data-mini="slower" title="Lebih lambat ([)" aria-label="Lebih lambat">−</button>
      <span class="rd-val"></span>
      <button type="button" data-mini="faster" title="Lebih cepat (])" aria-label="Lebih cepat">+</button>
      <button type="button" data-mini="close" title="Tutup" aria-label="Tutup">✕</button>`);
    mini.hidden = true;

    const toastBox = el("div", "rd-ui rd-toast");
    toastBox.setAttribute("role", "status");
    toastBox.setAttribute("aria-live", "polite");

    [fab, panel, mini, toastBox].forEach(n => document.body.appendChild(n));
    const section = name => panel.querySelector(`[data-sec="${name}"]`);

    // ---- preferensi ----
    function setPrefs(patch) {
      const prev = prefs;
      prefs = normalizePrefs({ ...prefs, ...patch });
      savePrefs(safeStorage(), prefs);
      syncPanel();
      prefListeners.forEach(fn => fn({ ...prefs }, { ...prev }));
      refresh();
    }

    function syncPanel() {
      panel.querySelectorAll("[data-pref]").forEach(input => {
        const v = prefs[input.dataset.pref];
        if (input.type === "checkbox") input.checked = v;
        else input.value = String(v);
      });
      panel.querySelector('[data-show="wpm"]').textContent = prefs.wpm;
      panel.querySelector('[data-show="rate"]').textContent = formatRate(prefs.rate);
    }

    panel.addEventListener("input", e => {
      const key = e.target.dataset && e.target.dataset.pref;
      if (!key) return;
      setPrefs({ [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
    });

    // ---- mode bar mini ----
    function activeMode() {
      return Object.values(modes)
        .filter(m => m.isActive())
        .sort((a, b) => (b.priority || 0) - (a.priority || 0))[0] || null;
    }

    function refresh() {
      const m = activeMode();
      mini.hidden = !m;
      if (!m) return;
      mini.querySelector(".rd-mode").textContent = m.label;
      mini.querySelector('[data-mini="prev"]').hidden = !m.prev;
      mini.querySelector('[data-mini="next"]').hidden = !m.next;
      mini.querySelector('[data-mini="play"]').textContent = m.isPlaying() ? "⏸" : "▶";
      mini.querySelector(".rd-val").textContent = m.speedKey === "rate" ? formatRate(prefs.rate) : `${prefs.wpm} wpm`;
    }

    mini.addEventListener("click", e => {
      const btn = e.target.closest("[data-mini]");
      const m = activeMode();
      if (!btn || !m) return;
      const what = btn.dataset.mini;
      if (what === "play") m.toggle();
      else if (what === "prev" && m.prev) m.prev();
      else if (what === "next" && m.next) m.next();
      else if (what === "close") m.close();
      else if (what === "slower" || what === "faster") run(what);
      refresh();
    });

    // ---- aksi ----
    function run(action) {
      const fn = actions[action];
      if (!fn) return false;
      fn();
      return true;
    }

    function changeSpeed(dir) {
      const m = activeMode();
      const speedKey = m ? m.speedKey : "wpm";
      setPrefs(bumpSpeed(prefs, dir, speedKey));
      toast(speedKey === "rate" ? `Suara ${formatRate(prefs.rate)}` : `${prefs.wpm} wpm`);
    }

    function goLesson(dir) {
      const nav = document.querySelector("nav.lesson-nav");
      if (!nav) return; // halaman reference: tidak ada navigasi lesson
      const links = [...nav.querySelectorAll("a[href]")].map(a => ({ rel: a.getAttribute("rel") || "", href: a.href }));
      const href = lessonTarget(links, dir);
      if (href) location.href = href;
      else toast(dir === "prev" ? "Ini lesson pertama" : "Ini lesson terakhir");
    }

    actions.guide = () => {
      setPrefs({ guide: !prefs.guide });
      toast(`Garis bantu ${prefs.guide ? "aktif" : "mati"}`);
    };
    actions.fix = () => {
      const fix = !prefs.fix;
      setPrefs(fix ? { fix, guide: true } : { fix });
      toast(`Garis fiksasi ${fix ? "aktif" : "mati"}`);
    };
    actions.slower = () => changeSpeed(-1);
    actions.faster = () => changeSpeed(1);
    actions.prevLesson = () => goLesson("prev");
    actions.nextLesson = () => goLesson("next");

    // ---- keyboard ----
    function keyDescriptor(e) {
      const a = document.activeElement;
      return {
        key: e.key, altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey,
        inEditable: !!(a && (a.isContentEditable || (a.closest && a.closest("input, textarea, select")))),
        inHScroll: inHorizontalScroller(a),
      };
    }

    function onKeydown(e) {
      if (e.defaultPrevented) return;
      if (e.key === "Escape" && !panel.hidden) { openPanel(false); fab.focus(); return; }
      const action = keyAction(keyDescriptor(e));
      if (action && run(action)) e.preventDefault();
    }

    // ---- panel buka/tutup ----
    function openPanel(open) {
      panel.hidden = !open;
      fab.setAttribute("aria-expanded", String(open));
    }
    fab.addEventListener("click", () => openPanel(panel.hidden));

    // ---- toast ----
    let toastTimer = null;
    function toast(msg) {
      toastBox.textContent = msg;
      toastBox.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastBox.classList.remove("show"), 1400);
    }

    syncPanel();

    return {
      main,
      reducedMotion,
      prefs: () => ({ ...prefs }),
      setPrefs,
      onPrefs: fn => { prefListeners.push(fn); },
      on: (action, fn) => { actions[action] = fn; },
      run,
      registerMode: (name, mode) => { modes[name] = mode; refresh(); },
      activate: name => Object.entries(modes).forEach(([n, m]) => { if (n !== name && m.pause) m.pause(); }),
      refresh,
      toast,
      panel: {
        guide: section("guide").querySelector(".rd-slot"),
        tts: section("tts").querySelector(".rd-slot"),
        sections: { guide: section("guide"), tts: section("tts") },
      },
      start: () => { document.addEventListener("keydown", onKeydown); refresh(); },
    };
  }

  function safeStorage() {
    try { return root.localStorage || null; } catch (e) { return null; }
  }

  function formatRate(rate) {
    return `${String(rate).replace(".", ",")}×`;
  }

  function inHorizontalScroller(node) {
    for (let n = node; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
      if (n.scrollWidth > n.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(n).overflowX)) return true;
    }
    return false;
  }

  // ==================== PACER + FIKSASI: DOM (issue 02) ====================
  // Daftarkan aksi "pacer" (P), mode bar mini "pacer" (priority 1, speedKey "wpm"), kontrol panel di
  // reader.panel.guide, dan dengarkan reader.onPrefs untuk guide/fix/fixN/wpm.
  function installPacer(reader) { // eslint-disable-line no-unused-vars
  }

  // ==================== TTS: DOM (issue 03) ====================
  // Daftarkan aksi "tts" (K), "ttsPrev" (J), "ttsNext" (L), mode bar mini "tts" (priority 2, speedKey
  // "rate", dengan prev/next), kontrol panel di reader.panel.tts, dan dengarkan reader.onPrefs untuk rate/voice.
  //
  // Selama TTS aktif, <html> diberi class "rd-tts-active" (sorotan E menggantikan visual pacer).
  function installTts(reader) {
    const synth = root.speechSynthesis || null;
    const Utterance = root.SpeechSynthesisUtterance || null;
    const main = reader.main;
    const state = { active: false, playing: false, idx: -1, token: 0, segs: [], voices: [], voice: null };

    // ---- pohon <main> untuk ttsSegments ----
    function toTree(node) {
      if (node.nodeType === 3) return node.nodeValue;
      if (node.nodeType !== 1) return null;
      const tag = node.tagName.toLowerCase();
      const out = { tag, classes: [...node.classList], open: !!node.open, ref: node, children: [] };
      if (tag === "svg") { out.label = node.getAttribute("aria-label") || ""; return out; }
      node.childNodes.forEach(c => { const t = toTree(c); if (t !== null) out.children.push(t); });
      return out;
    }
    const rebuild = () => { state.segs = ttsSegments(toTree(main)); };

    // ---- panel: tombol putar, pilihan suara, keterangan tanpa suara id-ID ----
    const slot = reader.panel.tts;
    slot.innerHTML = `
      <div class="rd-tts-ctl">
        <label><button type="button" data-tts="play">▶ Putar dari sini</button> <kbd>K</kbd></label>
        <label data-tts="voice-row">Suara <select data-tts="voice"></select></label>
      </div>
      <p class="rd-warn" data-tts="warn" hidden>Perangkat ini tidak punya suara bahasa Indonesia (id-ID), jadi fitur dengarkan tidak tersedia.</p>`;
    const ctl = slot.querySelector(".rd-tts-ctl");
    const playBtn = slot.querySelector('[data-tts="play"]');
    const voiceRow = slot.querySelector('[data-tts="voice-row"]');
    const voiceSel = slot.querySelector('[data-tts="voice"]');
    const warn = slot.querySelector('[data-tts="warn"]');
    const rateInput = reader.panel.sections.tts.querySelector('[data-pref="rate"]');
    const rateRow = rateInput && rateInput.closest("label");

    function loadVoices() {
      let all = [];
      try { all = synth && Utterance ? synth.getVoices() : []; } catch (e) { all = []; }
      const { list, selected } = ttsVoices(all, reader.prefs().voice);
      state.voices = list;
      state.voice = selected;
      voiceSel.innerHTML = "";
      list.forEach(v => {
        const o = document.createElement("option");
        o.value = v.voiceURI;
        o.textContent = v.name;
        voiceSel.appendChild(o);
      });
      if (selected) voiceSel.value = selected.voiceURI;
      const ok = list.length > 0;
      ctl.hidden = !ok;
      if (rateRow) rateRow.hidden = !ok;
      voiceRow.hidden = list.length < 2;
      warn.hidden = ok;
      if (!ok && state.active) close();
    }
    if (synth && typeof synth.addEventListener === "function") synth.addEventListener("voiceschanged", loadVoices);
    else if (synth) synth.onvoiceschanged = loadVoices;
    loadVoices();

    voiceSel.addEventListener("change", () => reader.setPrefs({ voice: voiceSel.value }));

    // ---- sorotan blok gaya E ----
    const bar = document.createElement("div");
    bar.className = "rd-ui rd-tts-bar";
    const tint = document.createElement("div");
    tint.className = "rd-ui rd-tts-tint";
    bar.hidden = tint.hidden = true;
    document.body.append(tint, bar);

    function place() {
      const seg = state.active && state.segs[state.idx];
      bar.hidden = tint.hidden = !seg || !seg.ref.isConnected;
      if (bar.hidden) return;
      const r = seg.ref.getBoundingClientRect();
      const m = main.getBoundingClientRect();
      const cs = getComputedStyle(main);
      const left = m.left + parseFloat(cs.paddingLeft) + root.scrollX;
      const width = m.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const top = r.top + root.scrollY - 4;
      Object.assign(tint.style, { left: `${left - 8}px`, top: `${top}px`, width: `${width + 16}px`, height: `${r.height + 8}px` });
      Object.assign(bar.style, { left: `${left - 20}px`, top: `${top}px`, height: `${r.height + 8}px` });
    }
    root.addEventListener("resize", place);
    if (root.ResizeObserver) new ResizeObserver(place).observe(main);

    function scrollToBlock(el) {
      const dy = ttsScrollDelta(el.getBoundingClientRect(), root.innerHeight);
      if (dy) root.scrollBy({ top: dy, behavior: reader.reducedMotion ? "auto" : "smooth" });
    }

    // ---- pemutar ----
    function render() {
      document.documentElement.classList.toggle("rd-tts-active", state.active);
      playBtn.textContent = state.playing ? "⏸ Jeda suara" : state.active ? "▶ Lanjutkan suara" : "▶ Putar dari sini";
      place();
      reader.refresh();
    }

    function cancel() {
      state.token++; // utterance lama yang selesai/dibatalkan tidak boleh memicu blok berikutnya
      try { if (synth) synth.cancel(); } catch (e) { /* abaikan */ }
    }

    function speak(i) {
      if (!state.voices.length) { reader.toast("Tidak ada suara bahasa Indonesia"); return; }
      if (!state.segs.length) rebuild();
      if (!state.segs.length) { reader.toast("Tidak ada teks untuk dibacakan"); return; }
      if (i >= state.segs.length) { close(); reader.toast("Selesai dibacakan"); return; }
      const idx = Math.max(0, i);
      cancel();
      const my = state.token;
      Object.assign(state, { idx, active: true, playing: true });
      const seg = state.segs[idx];
      const u = new Utterance(seg.text);
      u.lang = "id-ID";
      if (state.voice) u.voice = state.voice;
      u.rate = reader.prefs().rate;
      u.onend = () => { if (my === state.token && state.playing) speak(state.idx + 1); };
      u.onerror = e => {
        if (my !== state.token || /interrupted|canceled/.test(e && e.error)) return;
        pause();
        reader.toast("Suara gagal diputar");
      };
      reader.activate("tts");
      try { synth.speak(u); } catch (e) { pause(); reader.toast("Suara gagal diputar"); return; }
      scrollToBlock(seg.ref);
      render();
    }

    function pause() {
      if (!state.playing) return;
      state.playing = false;
      cancel();
      render();
    }

    function close() {
      state.playing = false;
      cancel();
      state.active = false;
      render();
    }

    // Lanjut dari blok yang sama (daftar blok dibangun ulang: details bisa sudah dibuka/ditutup).
    function resume() {
      const cur = state.segs[state.idx] && state.segs[state.idx].ref;
      rebuild();
      const k = state.segs.findIndex(s => s.ref === cur);
      speak(k >= 0 ? k : startFromView());
    }

    function startFromView() {
      return ttsStartIndex(state.segs.map(s => s.ref.getBoundingClientRect()), root.innerHeight, root.scrollY);
    }

    function toggle() {
      if (state.playing) pause();
      else if (state.active) resume();
      else { rebuild(); speak(startFromView()); }
    }
    const step = dir => { if (state.active) speak(state.idx + dir); };

    reader.on("tts", toggle);
    reader.on("ttsPrev", () => step(-1));
    reader.on("ttsNext", () => step(1));
    playBtn.addEventListener("click", toggle);

    reader.registerMode("tts", {
      label: "Suara",
      priority: 2,
      speedKey: "rate",
      isActive: () => state.active,
      isPlaying: () => state.playing,
      toggle,
      close,
      // Dipanggil reader.activate() saat mode lain (pacer) mulai: TTS berhenti dan sorotannya hilang
      // supaya bar mini dan visual pindah ke mode itu.
      pause: close,
      prev: () => step(-1),
      next: () => step(1),
    });

    // Kecepatan/suara berubah saat diputar: ulangi blok yang sedang dibaca.
    reader.onPrefs((p, prev) => {
      if (p.voice !== prev.voice) loadVoices();
      if ((p.rate !== prev.rate || p.voice !== prev.voice) && state.playing) speak(state.idx);
    });

    // Klik paragraf saat TTS aktif: lompat ke blok itu (blok terdalam yang memuat titik klik).
    main.addEventListener("click", e => {
      if (!state.active || e.defaultPrevented) return;
      if (e.target.closest("a, button, input, select, textarea, label, summary, .quiz, .order, .timer, pre")) return;
      if (String(root.getSelection ? root.getSelection() : "")) return;
      let k = -1;
      state.segs.forEach((s, i) => { if (s.ref.contains(e.target)) k = i; });
      if (k >= 0) speak(k);
    });

    root.addEventListener("pagehide", cancel);
  }

  // ==================== mulai ====================
  const main = document.querySelector("main");
  if (!main) return;
  const reader = createReader(main);
  installPacer(reader);
  installTts(reader);
  reader.start();
})(typeof globalThis !== "undefined" ? globalThis : this);
