## Agent skills

### Issue tracker

Issue dan spec disimpan sebagai file markdown lokal di `.scratch/<feature>/` (gitignored, tidak di-commit). See `docs/agents/issue-tracker.md`.

### Triage labels

Lima label bawaan (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), ditulis sebagai baris `Status:` di file issue. See `docs/agents/triage-labels.md`.

### Domain docs

Multi-context: `GLOSSARY-MAP.md` di root menunjuk `sysdesign/GLOSSARY.md` (track system design), `nodejs/GLOSSARY.md` (track Node.js + NestJS), `soledev/GLOSSARY.md` (track sole developer di perusahaan non-tech), dan `odoo/GLOSSARY.md` (track Odoo development dengan Python, dengan lab di `odoo/lab/`). `docs/adr/` di root. Struktur: satu folder per track (`sysdesign/`, `nodejs/`, `soledev/`, `odoo/`); komponen bersama di `assets/` (aturan halaman: `assets/README.md`), test di `tests/{shared,sysdesign,nodejs,soledev,odoo}/`. Konvensi track: `docs/adr/0001-konvensi-track.md`. See `docs/agents/domain.md`.

### PWA

Situs yang dideploy adalah PWA: `scripts/build-pwa.js` menyuntik tag PWA dan membuat service worker di artefak `_site/`, lalu GitHub Actions men-deploy dari `main`. HTML sumber tidak berubah dan tetap jalan dari `file://`, jadi lesson baru tidak perlu tag PWA. See `docs/adr/0002-pwa.md`.
