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
 * Logic murni diuji lewat require() di tests/shared/reader*.test.js (inti, pacer, TTS).
 */
(function (root) {
  "use strict";

  // ==================== INTI: logic murni (issue 01) ====================
  const PREF_RANGES = {
    fixN: { min: 2, max: 4, step: 1, def: 3 },
    wpm: { min: 150, max: 800, step: 25, def: 300 },
    rate: { min: 0.75, max: 2, step: 0.25, def: 1.5 },
  };

  // Garis baca bersama pacer dan TTS (bagian tinggi viewport), dan lebar layar "sempit" (px).
  const READ_LINE = 0.35;
  const NARROW_PX = 600;

  // Peta blok bersama pacer dan TTS:
  //   prose  blok prosa: disapu pacer per baris, dibacakan TTS satu segmen per blok
  //   stop   blok non-prosa: pacer berhenti di depannya (TTS membaca tabel/diagram/figcaption dengan caranya sendiri)
  //   skip   tidak pernah dibacakan TTS (tag dan class); pre dan widget juga blok stop pacer
  const BLOCKS = {
    prose: ["h1", "h2", "h3", "h4", "p", "li", "dt", "dd", "summary", "figcaption", "blockquote"],
    stop: ["pre", "table", ".flow", "figure", "svg.diagram", ".quiz", ".order", ".timer", "details:not([open])"],
    skipTags: ["pre", "nav", "script", "style", "template"],
    skipClasses: ["quiz", "order", "timer", "rd-ui"],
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
  // Ctrl+Alt bersamaan adalah AltGr di Windows/Linux: tata letak seperti Jerman mengetik [ dan ] dengannya.
  function keyAction(k) {
    if (!k || k.metaKey || k.shiftKey || k.inEditable) return null;
    const action = KEY_ACTIONS[String(k.key).toLowerCase()] || null;
    const altGr = k.ctrlKey && k.altKey;
    if (altGr ? action !== "slower" && action !== "faster" : k.ctrlKey || k.altKey) return null;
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
  // Diuji di tests/shared/reader-pacer.test.js. Koordinat di sini bebas satuan (DOM memberi px dokumen).

  // Rect dari Range.getClientRects() satu blok -> baris visual { left, right, top, bottom }, urut atas ke bawah.
  // Satu baris bisa terdiri dari beberapa rect (teks, <code>, <a>); rect masuk ke baris yang rentang
  // vertikalnya memuat titik tengah rect itu. Rect kosong/garis tipis (border, <br>) dibuang.
  function groupLines(rects) {
    const lines = [];
    [...(rects || [])]
      .filter(r => r.right - r.left > 1 && r.bottom - r.top > 4)
      .sort((a, b) => a.top - b.top)
      .forEach(r => {
        const mid = (r.top + r.bottom) / 2;
        const line = lines.find(l => mid >= l.top && mid <= l.bottom);
        if (!line) { lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom }); return; }
        line.left = Math.min(line.left, r.left);
        line.right = Math.max(line.right, r.right);
        line.top = Math.min(line.top, r.top);
        line.bottom = Math.max(line.bottom, r.bottom);
      });
    return lines;
  }

  // Jumlah kata per baris tidak bisa diukur langsung; perkirakan proporsional terhadap lebar baris di
  // dalam bloknya. Minimal 1 kata supaya setiap baris tetap disapu.
  function wordsPerLine(totalWords, lines) {
    const widths = (lines || []).map(l => Math.max(0, l.right - l.left));
    const sum = widths.reduce((s, w) => s + w, 0) || 1;
    return widths.map(w => Math.max(1, Math.round((totalWords * w) / sum)));
  }

  // Durasi sapuan satu baris: kata / WPM menit.
  function sweepMs(words, wpm) {
    return (words / wpm) * 60000;
  }

  // Blok non-prosa: pacer berhenti di depannya. Blok prosa: disapu per baris.
  const PACER_STOP = BLOCKS.stop.join(", ");
  const PACER_PROSE = BLOCKS.prose.join(", ");

  // `d`: { stop, prose, inStop, inNav, hasProse } (lihat test). -> "prose" | "stop" | "skip".
  function classifyBlock(d) {
    if (d.inNav || d.inStop) return "skip";
    if (d.stop) return "stop";
    if (d.prose && !d.hasProse) return "prose"; // hanya blok prosa terdalam
    return "skip";
  }

  // Indeks item "line" yang titik tengahnya paling dekat ke y (garis baca, atau titik klik); -1 kalau tidak ada.
  function nearestLine(items, y) {
    let best = -1;
    let bestDist = Infinity;
    (items || []).forEach((it, i) => {
      if (it.type !== "line") return;
      const dist = Math.abs((it.top + it.bottom) / 2 - y);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    return best;
  }

  // Lanjut dari mana saat pacer dijalankan. `st`: { active, idx, atStop, done }; `y`: garis baca (px dokumen).
  // -> { idx, atStop, reset } (reset: sapu baris dari awal). Pacer tertutup atau sudah selesai (`done`, juga
  // kalau halaman bertambah panjang sesudahnya): mulai dari baris terdekat garis baca. Berhenti di blok stop:
  // lanjut ke item sesudahnya (bisa stop lagi). Selain itu: lanjut di tempat.
  function pacerResume(st, items, y) {
    if (!st.active || st.done || st.idx < 0 || !items[st.idx]) return { idx: nearestLine(items, y), atStop: false, reset: true };
    if (!st.atStop) return { idx: st.idx, atStop: false, reset: false };
    const next = items[st.idx + 1];
    return { idx: st.idx + 1, atStop: !!next && next.type === "stop", reset: true };
  }

  // Jumlah bagian kolom untuk garis fiksasi: preferensi, tapi selalu 2 di layar sempit (pref tidak diubah).
  function effectiveFixN(fixN, viewportWidth) {
    return viewportWidth < NARROW_PX ? 2 : fixN;
  }

  // Posisi x garis fiksasi yang membagi kolom [left, right] menjadi n bagian sama (n - 1 garis).
  function fixationXs(left, right, n) {
    const xs = [];
    for (let i = 1; i < n; i++) xs.push(left + ((right - left) * i) / n);
    return xs;
  }

  const pacerLogic = {
    PACER_STOP, PACER_PROSE, groupLines, wordsPerLine, sweepMs, classifyBlock, nearestLine, pacerResume, effectiveFixN,
    fixationXs,
  };

  // ==================== TTS: logic murni (issue 03) ====================
  // Tulis fungsi murni TTS di sini dan daftarkan di objek ini (diuji di tests/shared/reader-tts.test.js).
  //
  // Segmentasi bekerja pada pohon ringan yang dibangun sisi DOM dari <main>:
  //   elemen = { tag, classes?, open?, label?, ref?, children?: [elemen | string] }
  // `ref` dibawa apa adanya ke hasil (sisi DOM mengisinya dengan elemen aslinya).
  const TTS_READ = new Set(BLOCKS.prose);

  const ttsText = s => s.replace(/\s+/g, " ").trim();

  // Elemen yang bukan teks inline: kalau ada di dalam p/li, dibaca sebagai segmen sendiri (atau dilewati).
  const TTS_BLOCK = new Set([...TTS_READ, "ul", "ol", "dl", "div", "section", "article", "aside", "header",
    "footer", "figure", "table", "details", "pre", "svg", "nav"]);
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

  const TTS_SKIP_TAGS = new Set(BLOCKS.skipTags);
  const hasClass = (node, c) => (node.classes || []).includes(c);
  const ttsSkipped = node => TTS_SKIP_TAGS.has(node.tag) || BLOCKS.skipClasses.some(c => hasClass(node, c));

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
    // Teks lepas langsung di <div> (.kicker, .win, .source): satu segmen, kalau ada huruf/angka (bukan "→").
    if (node.tag === "div" && !hasClass(node, "flow")) {
      const text = ttsText(ttsInline(node));
      if (/[\p{L}\p{N}]/u.test(text)) out.push({ ref: node.ref, text });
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

  // `rects`: [{ top, bottom }] tiap segmen dalam koordinat viewport. Blok pertama yang mencapai garis
  // baca; kalau semua blok sudah lewat, blok terakhir; tanpa blok -1. Halaman belum digulir
  // (`scrollY` 0): dari blok pertama, supaya judul dan pembuka tidak terlewat.
  function ttsStartIndex(rects, viewportH, scrollY) {
    if (scrollY <= 0 && rects.length) return 0;
    const y = viewportH * READ_LINE;
    const i = rects.findIndex(r => r.bottom >= y);
    return i >= 0 ? i : rects.length - 1;
  }

  // Jarak gulir (px, positif = ke bawah) supaya blok yang dibaca terlihat: 0 selama blok berada di 10-70%
  // viewport, selain itu tepi atas dibawa ke 20% (blok lebih tinggi dari 60% viewport: ke 10%).
  function ttsScrollDelta(rect, viewportH) {
    if (rect.top >= viewportH * 0.1 && rect.bottom <= viewportH * 0.7) return 0;
    const tall = rect.bottom - rect.top > viewportH * 0.6;
    return Math.round(rect.top - viewportH * (tall ? 0.1 : 0.2));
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

  // ==================== DOM: pembantu bersama ====================
  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  // Fokus di kolom isian: tombol diketik ke sana, bukan pintasan.
  function editableFocused() {
    const a = document.activeElement;
    return !!(a && (a.isContentEditable || (a.closest && a.closest("input, textarea, select"))));
  }

  // Kolom teks <main> tanpa padding, koordinat viewport.
  function textColumn(main) {
    const r = main.getBoundingClientRect();
    const cs = getComputedStyle(main);
    return { left: r.left + parseFloat(cs.paddingLeft), right: r.right - parseFloat(cs.paddingRight) };
  }

  // Klik di kontrol, di dalam blok `blocks` (selektor), atau saat memilih teks: bukan klik baris/blok.
  function ignoredClick(e, blocks) {
    if (e.target.closest(`a, button, input, select, textarea, label, summary, ${blocks}`)) return true;
    return String(root.getSelection ? root.getSelection() : "") !== "";
  }

  const rangeAttrs = key => {
    const { min, max, step } = PREF_RANGES[key];
    return `min="${min}" max="${max}" step="${step}"`;
  };

  // ==================== INTI: DOM (issue 01) ====================
  /*
   * createReader() membangun UI bersama dan mengembalikan objek `reader`, satu-satunya titik sambung
   * untuk installPacer/installTts:
   *   reader.main                 elemen <main>
   *   reader.prefs()              salinan preferensi saat ini
   *   reader.setPrefs(patch)      normalisasi + simpan + sinkron panel + panggil pendengar onPrefs
   *   reader.onPrefs(fn)          fn(prefs, prev) setiap kali preferensi berubah
   *   reader.on(action, fn)       isi aksi: "pacer", "tts", "ttsPrev", "ttsNext"
   *   reader.run(action)          jalankan aksi (dipakai tombol panel / bar mini); false kalau kosong
   *   reader.registerMode(name, mode)  daftarkan mode bar mini (lihat MODE di bawah)
   *   reader.activate(name)       panggil saat mode `name` mulai jalan: mode lain di-pause()
   *   reader.refresh()            gambar ulang bar mini (panggil setelah state mode berubah)
   *   reader.panel.guide / .tts   slot kosong di bagian panel untuk kontrol milik fitur
   *   reader.panel.sections.tts   seluruh bagian panel TTS (mis. untuk menyembunyikan baris kecepatan)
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

    // ---- UI: tombol Aa, panel, bar mini, toast ----
    const fab = el("button", "rd-ui rd-fab", "Aa");
    fab.type = "button";
    fab.title = "Alat baca";
    fab.setAttribute("aria-label", "Alat baca");
    fab.setAttribute("aria-controls", "rd-panel");
    fab.setAttribute("aria-expanded", "false");

    const { min: nMin, max: nMax } = PREF_RANGES.fixN;
    const fixNOptions = Array.from({ length: nMax - nMin + 1 }, (_, i) => `<option>${nMin + i}</option>`).join("");
    const panel = el("div", "rd-ui rd-panel", `
      <section class="rd-sec" data-sec="guide">
        <h4>Garis bantu</h4>
        <div class="rd-slot"></div>
        <label><input type="checkbox" data-pref="guide"> Aktif <kbd>G</kbd></label>
        <label>WPM <input type="range" data-pref="wpm" ${rangeAttrs("wpm")}> <b data-show="wpm"></b></label>
        <label><input type="checkbox" data-pref="fix"> Garis fiksasi <kbd>D</kbd></label>
        <label>Titik <select data-pref="fixN">${fixNOptions}</select></label>
      </section>
      <section class="rd-sec" data-sec="tts">
        <h4>Dengarkan</h4>
        <div class="rd-slot"></div>
        <label>Kecepatan <input type="range" data-pref="rate" ${rangeAttrs("rate")}> <b data-show="rate"></b></label>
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
      if (href) location.href = href; // lesson pertama/terakhir: tidak melakukan apa-apa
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
      return {
        key: e.key, altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey,
        inEditable: editableFocused(),
        inHScroll: inHorizontalScroller(document.activeElement),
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
        sections: { tts: section("tts") },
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
  //
  // Item pacer (koordinat dokumen): { type: "line", el, k, left, right, top, bottom, words } untuk baris ke-k
  // sebuah blok prosa, atau { type: "stop", el, left, right, top, bottom } untuk blok non-prosa.
  // Daftar item diukur malas (hanya saat pacer dipakai) dan diukur ulang saat tata letak berubah.
  function installPacer(reader) {
    const main = reader.main;
    let prefs = reader.prefs();
    let items = [];
    let dirty = true;
    // done: sudah sampai akhir halaman. Selama TTS aktif, CSS (.rd-tts-active .rd-layer) menyembunyikan pacer.
    const st = { active: false, running: false, atStop: false, done: false, idx: -1, t: 0 };
    let lastFrame = null;

    const layer = el("div", "rd-ui rd-layer");
    const track = el("div", "rd-track");
    const bar = el("div", "rd-pacer");
    const stopBox = el("div", "rd-stopbox");
    const stopBtn = el("button", "rd-stopbtn", "Lanjut ▶ (P)");
    stopBtn.type = "button";
    layer.append(track, bar, stopBox, stopBtn);
    const fixLayer = el("div", "rd-ui rd-fix");
    fixLayer.setAttribute("aria-hidden", "true");
    layer.setAttribute("aria-hidden", "true");
    document.body.append(layer, fixLayer);

    // ---- panel ----
    const slot = reader.panel.guide;
    const panelBtn = el("button");
    panelBtn.type = "button";
    const panelRow = el("label");
    panelRow.append(panelBtn, " ", el("kbd", null, "P"));
    const narrowNote = el("small", "rd-note", "Layar sempit: garis fiksasi otomatis 2 bagian.");
    slot.append(panelRow, narrowNote);
    panelBtn.addEventListener("click", toggle);
    stopBtn.addEventListener("click", toggle);

    // ---- pengukuran ----
    const words = s => (s.match(/\S+/g) || []).length;
    const docBox = r => ({ left: r.left + scrollX, right: r.right + scrollX, top: r.top + scrollY, bottom: r.bottom + scrollY });

    function measure() {
      const out = [];
      main.querySelectorAll(`${PACER_STOP}, ${PACER_PROSE}`).forEach(el => {
        const parentStop = el.parentElement && el.parentElement.closest(PACER_STOP);
        const kind = classifyBlock({
          stop: el.matches(PACER_STOP),
          prose: el.matches(PACER_PROSE),
          inStop: !!(parentStop && main.contains(parentStop)),
          inNav: !!el.closest("nav"),
          hasProse: !!el.querySelector(PACER_PROSE),
        });
        if (kind === "stop") {
          const r = el.getBoundingClientRect();
          if (r.width || r.height) out.push({ type: "stop", el, ...docBox(r) });
        } else if (kind === "prose") {
          const { rects, text } = proseRects(el);
          const lines = groupLines(rects);
          const counts = wordsPerLine(words(text), lines);
          lines.forEach((l, k) => out.push({ type: "line", el, k, ...docBox(l), words: counts[k] }));
        }
      });
      // <li>teks <pre>..</pre> teks</li>: baris sesudah blok stop bersarang harus datang sesudah stop-nya.
      return out.map((it, i) => [it, i]).sort((a, b) => a[0].top - b[0].top || a[1] - b[1]).map(p => p[0]);
    }

    // Rect dan teks blok prosa, tanpa isi blok stop yang bersarang di dalamnya (mis. <pre> di dalam <li>).
    function proseRects(el) {
      const range = document.createRange();
      if (!el.querySelector(PACER_STOP)) {
        range.selectNodeContents(el);
        return { rects: [...range.getClientRects()], text: el.textContent };
      }
      const rects = [];
      let text = "";
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (n.parentElement.closest(PACER_STOP)) continue;
        range.selectNodeContents(n);
        rects.push(...range.getClientRects());
        text += ` ${n.data}`;
      }
      return { rects, text };
    }

    // Ukur ulang dan pertahankan posisi: item yang sama (blok + nomor baris) kalau masih ada.
    function ensureItems() {
      if (!dirty) return;
      const cur = items[st.idx];
      items = measure();
      dirty = false;
      if (!st.active || !cur) return;
      let i = items.findIndex(it => it.el === cur.el && (it.k || 0) === (cur.k || 0));
      if (i < 0) i = items.findIndex(it => it.el === cur.el || cur.el.contains(it.el)); // details dibuka, baris berkurang
      if (i < 0) i = nearestLine(items, cur.top);
      if (i >= 0 && items[i].type === "line" && st.atStop) st.atStop = false; // blok stop berubah jadi prosa
      st.idx = i;
    }

    function invalidate() {
      dirty = true;
      if (st.active) { ensureItems(); render(); }
    }

    // ---- gambar ----
    const place = (n, l, t, w, h) => {
      n.style.left = `${l}px`; n.style.top = `${t}px`; n.style.width = `${w}px`; n.style.height = `${h}px`;
    };

    function render() {
      const it = st.active && prefs.guide ? items[st.idx] : null;
      const isLine = !!it && it.type === "line";
      track.hidden = bar.hidden = !isLine;
      stopBox.hidden = !(it && it.type === "stop");
      stopBtn.hidden = !(it && it.type === "stop" && st.atStop);
      if (isLine) {
        place(track, it.left - 2, it.top, it.right - it.left + 4, it.bottom - it.top);
        place(bar, it.left + Math.min(1, st.t) * (it.right - it.left), it.top - 3, 3, it.bottom - it.top + 6);
      } else if (it) {
        place(stopBox, it.left, it.top, it.right - it.left, it.bottom - it.top);
        stopBtn.style.left = `${it.left}px`;
        stopBtn.style.top = `${Math.max(0, it.top - 36)}px`;
      }
      panelBtn.textContent = st.running ? "⏸ Jeda pacer" : "▶ Jalankan pacer";
    }

    function renderFix() {
      fixLayer.textContent = "";
      narrowNote.hidden = innerWidth >= NARROW_PX;
      if (!prefs.guide || !prefs.fix) return;
      const c = textColumn(main);
      fixationXs(c.left, c.right, effectiveFixN(prefs.fixN, innerWidth)).forEach(x => {
        const v = el("div");
        v.style.left = `${x}px`;
        fixLayer.appendChild(v);
      });
    }

    // ---- gulir ----
    const guideY = () => scrollY + innerHeight * READ_LINE;
    function scrollToDocY(y) {
      root.scrollTo({ top: Math.max(0, y - innerHeight * READ_LINE), behavior: reader.reducedMotion ? "auto" : "smooth" });
    }
    const middle = it => (it.top + it.bottom) / 2;
    const scrollToItem = it => scrollToDocY(it.type === "stop" ? it.top + 40 : middle(it));

    // ---- jalan ----
    function frame(now) {
      if (!st.running) { lastFrame = null; return; }
      const it = items[st.idx];
      if (lastFrame != null && it && it.type === "line") {
        const dt = Math.min(100, now - lastFrame); // tab di latar belakang: jangan melompati baris
        st.t += dt / sweepMs(it.words, prefs.wpm);
        if (st.t >= 1) advance();
      }
      lastFrame = now;
      render();
      if (st.running) requestAnimationFrame(frame);
      else { lastFrame = null; reader.refresh(); }
    }

    function advance() {
      const prev = items[st.idx];
      st.idx += 1;
      st.t = 0;
      const it = items[st.idx];
      if (!it) {
        st.idx = items.length - 1;
        st.t = 1;
        st.running = false;
        st.done = true;
        reader.toast("Pacer selesai: akhir halaman");
        return;
      }
      if (it.type === "stop") {
        st.running = false;
        st.atStop = true;
        scrollToItem(it);
        return;
      }
      if (!prev || Math.abs(prev.top - it.top) > 2) scrollToItem(it);
    }

    function play() {
      if (!prefs.guide) reader.setPrefs({ guide: true });
      ensureItems();
      const fromStop = st.active && !st.done && st.atStop;
      const next = pacerResume(st, items, guideY());
      st.idx = next.idx;
      st.atStop = next.atStop;
      if (next.reset) st.t = 0;
      if (st.idx < 0 || !items[st.idx]) { reader.toast("Tidak ada teks untuk pacer"); return; }
      if (fromStop) scrollToItem(items[st.idx]);
      start();
    }

    // Tampilkan dan jalankan pacer dari st.idx (kecuali sedang berhenti di depan blok stop).
    function start() {
      const wasRunning = st.running;
      st.active = true;
      st.done = false;
      st.running = !st.atStop;
      reader.activate("pacer");
      render();
      reader.refresh();
      if (st.running && !wasRunning) requestAnimationFrame(frame);
    }

    function pause() {
      st.running = false;
      render();
      reader.refresh();
    }

    function toggle() {
      if (st.running) pause();
      else play();
    }

    function close() {
      st.running = false;
      st.active = false;
      st.atStop = false;
      st.done = false;
      st.idx = -1;
      render();
      reader.refresh();
    }

    // ---- gulir manual: jeda, lalu sinkron ke baris terdekat garis baca setelah gulir berhenti ----
    let userScroll = false;
    let scrollTimer = null;
    function onScrollIntent() {
      if (!st.active) return;
      userScroll = true;
      if (st.running) { pause(); reader.toast("Pacer dijeda (gulir manual)"); }
    }
    root.addEventListener("wheel", onScrollIntent, { passive: true });
    root.addEventListener("touchmove", onScrollIntent, { passive: true });
    document.addEventListener("keydown", e => {
      if (e.altKey || e.ctrlKey || e.metaKey || editableFocused()) return;
      if (/^(PageUp|PageDown|Home|End|ArrowUp|ArrowDown| )$/.test(e.key)) onScrollIntent();
    });
    root.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (userScroll && st.active && !st.atStop) {
          ensureItems();
          const i = nearestLine(items, guideY());
          if (i >= 0) { st.idx = i; st.t = 0; st.done = false; render(); }
        }
        userScroll = false;
      }, 150);
    }, { passive: true });

    // ---- klik baris saat mode pacer terbuka (jalan atau jeda): pacer pindah ke sana dan jalan ----
    // Pacer tertutup: klik biasa tidak diambil alih. TTS aktif: klik milik TTS.
    main.addEventListener("click", e => {
      if (!st.active || !prefs.guide || document.documentElement.classList.contains("rd-tts-active")) return;
      if (ignoredClick(e, PACER_STOP)) return;
      ensureItems();
      const i = nearestLine(items, e.pageY);
      if (i < 0) return;
      st.idx = i;
      st.t = 0;
      st.atStop = false;
      start();
    });

    // ---- tata letak berubah: ukur ulang ----
    let resizeTimer = null;
    root.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { renderFix(); invalidate(); }, 150);
    });
    main.addEventListener("toggle", invalidate, true); // <details> dibuka/ditutup (toggle tidak bubble)
    root.addEventListener("load", invalidate); // gambar/font selesai dimuat
    if (root.ResizeObserver) new ResizeObserver(() => { renderFix(); invalidate(); }).observe(main); // mis. kuis dirender

    // ---- sambungan ke inti ----
    reader.on("pacer", toggle);
    reader.registerMode("pacer", {
      label: "Pacer",
      priority: 1,
      speedKey: "wpm",
      isActive: () => st.active && prefs.guide,
      isPlaying: () => st.running,
      toggle,
      close,
      // Dipanggil inti saat mode lain (TTS) mulai: jeda; CSS menyembunyikan pacer, garis fiksasi tetap.
      pause,
    });
    reader.onPrefs((next, prev) => {
      prefs = next;
      if (!next.guide && prev.guide) close();
      if (next.guide !== prev.guide || next.fix !== prev.fix || next.fixN !== prev.fixN) renderFix();
    });

    render();
    renderFix();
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
    const TTS_SKIP = [...BLOCKS.skipTags, ...BLOCKS.skipClasses.map(c => `.${c}`)].join(", ");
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
        const o = el("option");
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
    const bar = el("div", "rd-ui rd-tts-bar");
    const tint = el("div", "rd-ui rd-tts-tint");
    bar.hidden = tint.hidden = true;
    document.body.append(tint, bar);

    function place() {
      const seg = state.active && state.segs[state.idx];
      bar.hidden = tint.hidden = !seg || !seg.ref.isConnected;
      if (bar.hidden) return;
      const r = seg.ref.getBoundingClientRect();
      const c = textColumn(main);
      const left = c.left + root.scrollX;
      const width = c.right - c.left;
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
      if (!state.active || e.defaultPrevented || ignoredClick(e, TTS_SKIP)) return;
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
