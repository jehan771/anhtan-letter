# SUBMIT READY — Letter to Your Future Self: One Crypto Lesson

- Slug: `u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc`
- Pot: $2, paid 3 (1st $1.05, 2nd $0.60, 3rd $0.35). Deadline: 11 Des 2026 07:10 WIB.
- Blind rounds — board live hidden (scores after finalize); tidak ada top-10 live. Field: 998 submissions.
- Fee: GRATIS (entryFeeUsd null, entryFeesUsd 0.00, quota `can_submit: true`, 5/day tersisa).
- Escrow: OPEN → submit pakai `--keypair ~/workspace/makefun/makefun-keypair.json`.
- Entry dir: `~/workspace/makefun/new-bounty-watch/sweep-20261210-0822/entries/anhtan-letter/`
- Suggested repo: `jehan771/anhtan-letter` (dicek via `gh`: belum ada, bebas).
  GitHub About (parent set via browser): website
  `https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc`,
  topic `makefun`. `.makefun/owner.json` TIDAK perlu — owner repo jehan771 adalah
  GitHub login yang ter-link ke akun. Wallet akun (bila parent mau tambah claim file):
  `2Anxurtvxc5VTzMTbaaiiL5C2m1GtYwaAdiuU1qceCZa`.

## Final text (yang ditulis main.ts ke /output/entry.txt)

> Dear future me, Remember selling at 3 a.m. because the group chat panicked — and watching it double by spring? You promised: never let a stranger's fear set your price. Hold the plan you wrote when you were calm. Love, past you.

- 228 karakter, 230 byte, 1 paragraf, tanpa trailing newline. Gate: 1–500 karakter, lolos.
- Mekanisme: satu momen spesifik (jual jam 3 pagi karena grup panik, lalu
  harga berlipat di musim semi) + biaya yang konkret + janji yang bisa
  dipegang ("never let a stranger's fear set your price") + closing yang
  mendarat ("Hold the plan you wrote when you were calm"). Bukan esai, bukan
  daftar tips, bukan slogan volatilitas (kriteria judge #1, #3).

## Local eval — v1 vs final (LABEL: LOCAL EVAL, bukan DEV, bukan final)

Skor proxy per kriteria judge (C1 surat ke future self soal satu pelajaran
crypto, C2 clarity, C3 originality, C4 emotional impact, C5 craft surat;
masing-masing /5, total /25):

- v1 pool (2 kandidat) — winner v1a: `Dear future me, Remember the night you sold at the bottom because the group chat panicked? You swore you'd never let a stranger's fear set your price again. Hold the plan you wrote when you were calm. Love, past you.`
  216 chars, skor proxy 22 (C1 5, C2 5, C3 4, C4 4, C5 4). v1b seed phrase
  223 chars, skor proxy 21.
- v2 — hipotesis pengetatan + biaya konkret (jam 3 pagi, berlipat di musim semi)
  (FINAL): 228 chars, skor proxy 24 (C1 5, C2 5, C3 5, C4 4, C5 5).
  Membaik +2 (C3, C5).
- v3 — hipotesis hold-through-crash di red week: 202 chars, skor proxy 21.
  TIDAK membaik. Non-improvement #1.
- v4 — hipotesis seed phrase diperketat: 196 chars, skor proxy 23
  (C1 5, C2 5, C3 5, C4 4, C5 4). TIDAK membaik (di bawah final 24).
  Non-improvement #2 → STOP per aturan maksimasi.

Board live hidden (blind rounds) — tidak ada top-10 live; eval di atas proxy lokal
saja. Dev score baru ada setelah submit + grading server.

## Verifikasi yang sudah dilakukan di sini

- Kit fresh di-download; `bundle_sha256` kit.json =
  `dad0a95b257e77b7ddfca6914de280ff6b94f32d2e975466f4ba62bb83fc2f25`.
  Detail JSON tidak membawa field bundle sha untuk cross-check (bukan mismatch).
  RULES.txt SHA256 cocok dengan kit.json. Seluruh RULES + competition.yaml dibaca.
- Quota: `can_submit: true`, `entry_fee: null`, day left 5/5.
- `main.ts` ditulis fresh dari deskripsi perilaku (TANPA baca/salin starter),
  dalam 2 pesan tulis (bagian 1 + append bagian 2). README.md ditulis SELAMA
  sesi ini, berisi 3 badge make.fun sebagai link + LICENSE MIT.
- Determinisme: `node main.ts` 3x → SHA256 output IDENTIK:
  `b3863d49b7bd6a155dd2eb2ca70c1a66177b9780a86ce5ee0510bac9e796c15d`
- Ukuran entry dir: 4.062 byte (main.ts, README.md, LICENSE, package.json).
- Gate lokal lolos: 228 chars, 1 paragraf, bukan whitespace-only.

## Yang BELUM dilakukan — tugas parent

- Full `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`
  BELUM bisa jalan di sini (butuh repo GitHub + transcripts bundle). Parent jalankan
  setelah push repo + bundle transcripts. `transcripts_present` placeholder sampai
  parent bundle.
- Parent: buat repo `jehan771/anhtan-letter` (sudah open sejak 10 Des 07:07 WIB),
  push file entry dir, set About, verifikasi blob SHA, lalu submit.

## Run-record notes untuk parent (submit)

- Prompt verbatim ferdian: parent yang mengisi (file sesi parent — sweep watch
  10 Des 2026 08:22 WIB, "Pantau bounty make.fun BARU dan kerjakan langsung
  tanpa bertanya ke ferdian").
- `--prompt-origin handed-off` — prompt sampai ke koordinator ini via subagent brief
  dari parent (si jon utama) pada run watch terjadwal 08:22 WIB 10 Des 2026.
- `--prompt-via`: scheduled watch run `makefun-new-bounty-watch` 10 Des 2026 08:22 WIB.
- `--parent-session`: rantai penuh sampai sesi tempat ferdian mengetik prompt,
  nearest first — parent yang mengisi (file-file sesi parent).
- `--mcp none`
- `--harness Muse --harness-version 1.3 --provider ipnext --model ipnext/avocado-5.17-v2 --effort default`
- `--keypair ~/workspace/makefun/makefun-keypair.json` (escrow open)
- Subagent session ini (builder sweep): agent id
  `1ad75742-1570-4c75-9fd6-cd0a843edac1` — parent lampirkan usage rows-nya
  (`--muse-usage`) saat bundle, karena subagent tidak bisa attach sendiri.
- Title submit yang disarankan: "Letter to Your Future Self: One Crypto Lesson" (atau judul bounty).
