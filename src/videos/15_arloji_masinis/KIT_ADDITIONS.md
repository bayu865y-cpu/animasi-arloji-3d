# KIT_ADDITIONS — Arloji Masinis yang Tidak Pernah Telat (stok #11, v1, 11 Des 2026)

Dokumen ini mencatat SEMUA perubahan kit untuk video ini, supaya video berikutnya tahu apa yang sudah ditambahkan dan apa yang masih estimasi. Pola salin karakter mengikuti Lilin (clerk/sedyatmo/pekerja dari v4).

## 1. Karakter baru (disalin verbatim dari kit v4)

Sumber: `~/workspace/workflow-v2-materi/kit-v4/animated-shorts-kit/code/src/engine/` (paket "railroad v4", Wild West 1880).

**File yang diubah di kit kerja** (`~/workspace/animated-shorts-kit/code/src/engine/`):
- `chars/charparts.ts` — `Who` + `'engineer' | 'boss' | 'bossRage' | 'tycoon' | 'conductor' | 'pekerja2'`; `HatKind` + `'tophat'`; `Look` + `hatStripe?: string`; 6 entri LOOKS + 6 entri SHAPES (verbatim v4); fragmen `hatStripe` di cabang `cap` hatTex; cabang `tophat` di hatTex (versi `celBand`, antara `bowler` dan `caping`).
- `chars_full/charparts.ts` — sama persis (file kembar).
- `chars_full/rig.tsx` — BRIM + `tophat: {y: 0.58, R: 1.2}` (verbatim v4).
- `camera/camera.ts` — `HAT_TOP` + `tophat: 0.48`; `HAT_W` + `tophat: 1.2`.
- `chars/rig.tsx` — TIDAK disentuh (sudah identik v4, tidak punya tabel BRIM).

**Karakter** (nama panggung di story → `who`):
| Panggung | who | Topi | Kostum | Ciri |
|---|---|---|---|---|
| Pak Bara (lead) | engineer | cap garis biru (`hatStripe: '#2e3c62'`) | rompi teal `#2f8a86`, kemeja krem, rambut hitam | cap masinis, rantai arloji |
| Pak Kondektur | conductor | cap navy | setelan navy `#2e3c62`, kumis, rantai arloji | cap navy, kumis |
| Pak Tuan | tycoon | top hat hitam | setelan ungu `#7d6aa8`, kumis, dasi | top hat |
| Pak Bos | boss | bowler hitam | rompi emas `#d8b040`, kumis | bowler, rompi emas |
| Pak Bos marah | bossRage | bowler hitam | setelan ungu | wajah "ungu" (lihat peringatan) |
| Dedi | pekerja2 | cap merah | rompi kuning `#f2c14e`, sarung tangan putih | cap merah |

**Peringatan jujur (bossRage):** `Look.skin: '#8f3fb5'` (ungu) TIDAK akan terlihat sebagai wajah ungu — semua kepala adalah bola putih (`FACE = '#fdf9f6'`); `Look.skin` hanya dipakai telinga samping dan lengan besar telanjang, dan boss tidak punya `bigArms`. Marah dibaca lewat `expr: 'angry'` + keringat + pose, bukan warna wajah. Jangan klaim wajah ungu di laporan visual.

**Peringatan jujur (tophat — ESTIMASI, bukan nilai v4):** v4 sendiri TIDAK punya entri `HAT_TOP`/`HAT_W` untuk `tophat` (bug laten, sama seperti bowler sebelum Lilin). Nilai yang dipakai: `HAT_TOP.tophat = 0.48` (turunan geometri hatTex: brim by0 = −ry×0.58 = −0.146 + mahkota 0.34 = 0.486 → 0.48; cross-check fedora 0.351 vs HAT_TOP 0.34), `HAT_W.tophat = 1.2` (= BRIM.R v4). Gates + still CU Pak Tuan wajib membuktikan mahkota tidak terpotong / tidak NaN. Bila gates hard > 0 karena tophat, perbaiki entrinya — JANGAN waive.

**Fragmen `hatStripe`:** di cabang `cap` hatTex, bila `look.hatStripe` ada, garis warna itu digambar di pita topi (dipakai engineer: garis biru navy di cap masinis).

## 2. Prop baru (story-local, `set.tsx` 15_arloji_masinis)

| Prop | Deskripsi | Catatan teknis |
|---|---|---|
| WatchProp | Arloji saku: casing emas r 0.15 (atau perak bila `isNew`), muka krem Ø 0.28 + angka 1–12 + jarum di angka 5 + rantai emas; varian `jammed`: muka dengan banner merah "MACET" + "10 THN" | Muka = MeshBasicMaterial (terbaca di TOD gelap); angka 1–12 dari canvas 512×512; posisi mengikuti dada Bara (`watch.p` di stage) |
| StationClockProp | Jam stasiun di tiang: cakram Ø 1.1 + analog + angka digital BESAR ("04:12" / "06:40" / "05:00" per beat) | MeshBasicMaterial; digital 104px di texture 512; posisi [26.8, 0, 5.5] |
| LocomotiveProp | Lokomotif dari primitif (bukan streetcar — papan "BROADWAY" salah): boiler + smokebox + cerobong + kubah uap + kabin teal + roda + cowcatcher merah + lampu depan + pelat "5" | Grup di [4, 0, 8.8], depan +x; rel z 7.85/9.75 |
| SteamProp | Uap: 5 bola putih transparan dari cerobong [6.35, 2.95, 8.8], naik + mengembang per frame, intensitas `amt` | MeshBasicMaterial transparent; jauh dari wajah |
| LoketBooth | Booth loket: dinding belakang + meja + 2 tiang depan + balok atas + atap; TANPA dinding samping (over-shoulder F20 tidak terhalang); tumpukan tiket + label "TIKET"; papan "TUTUP" hanya saat `st.tutup` | Meja di [−14, 0, 5.2] |
| JadwalBoard | Papan "JADWAL / KERETA 05:00 / TIKET DI LOKET" di [−20.5, 0, 4.0] | Canvas texture |
| GudangShed + RailStack | Gudang rel Z4 + tumpukan rel (logika gates terisi) | — |
| Platforms + TrackBed | Peron kayu (y 0.012, datar — tidak mengganggu floor check gates); ballast + 2 rel baja | — |
| BenchPeron ×2, LampPost ×2, CoalPile + ShovelProp | Pengisi zona (Poin 34 — wide tidak kosong) | — |
| DeskCloth + CoalSacks | Kain teal menutupi meja kerja biru STASIUN; karung menutupi ban kit | — |

## 3. Solids baru (`solids.ts`)

KEEP kit: `['bldg warung', 'bldg bengkel', 'counter', 'tyres']`. MINE 14 kotak: dinding belakang loket, meja loket, 2 tiang, papan JADWAL, tiang jam, 2 bangku peron, lokomotif [0.9, 7.3, 0, 2.9, 7.5, 10.1] (cowcatcher sampai x 7.25), tumpukan batu bara, gudang rel, tumpukan rel, 2 tiang lampu. `LOGIC_SOLIDS` filter `b[2] < 1.0`. GATE_WAIVERS kosong.

## 4. LOOK / TOD / MOOD (`look.ts`)

TOD: [[0,'workshop'],[6.45,'day'],[31.25,'golden'],[36.75,'workshop'],[42.65,'day']]; MOOD: 0.85 subuh (<6.45 dan 36.75–42.65), 0.30 pagi–siang, 0.50 sore golden. LAMPS = KIT_LAMPS.slice(3) + lampu peron [12,2.6,6.5] & [30,2.6,6.5] + glow jam [26.8,2.35,5.5] + headlamp loko [6.9,1.0,8.8] + lampu booth [−14,2.3,5.6]. SHAFTS [].

## 5. Hasil gates / QC v1 (11 Des 2026, diverifikasi Al — build v1 TIDAK LOLOS tahap 2)

- `tsc`: bersih (exit 0).
- `gates`: **PASS hard=0 waived=0 warnings=218** (semua EDGE: hook2 x40, semua2 x58,
  korban13 x27, tokoh2 x23, temu2 x21, end0 x22, end1 x11, korban22 x16 — sebagian
  besar EXPECTED kunci ECU/prop + over-shoulder). **Topi `cap` + `tophat` TERBUKTI
  lolos (nol NaN)** — risiko konsep §H.1 TERTUTUP.
- Test render 30 frame standar: **438.848 byte, SHA `4579f938a2cb4cc2cd565f5133400be4e19e01cfa93c50d3bbff469435b3c2aa`**,
  1080×1920 30 fps, 1,0 dtk.
- Test render 30 frame tajam: **707.456 byte, SHA `cb8d6ca9eac9b0fd31f09deaca3d087474a7ed18a94d4a081f4e0c7447bd5b46`**
  (+61% vs standar — pola Lilin).
- Still: **13 still 1080×1920 dibaca sendiri** (`workspace/animasi-arloji/v1-kerja/stills/`,
  f0010/f0090/f0260/f0500/f0530/f0640/f0780/f1030/f1120/f1175/f1430/f1570/f1620).
  **Vonis: 6 LOLOS, 2 SEBAGIAN, 5 GAGAL — v1 TIDAK LOLOS, JANGAN upload/render.**
- GAGAL: (A) Poin 34 — wide F1/F16/F22/F28 langit 29–55% + jalan 21–25% kosong
  (F32 FS end SEBAGIAN, langit ~29%); (B) F21 CU Kondektur — wajah TIDAK terlihat,
  tertutup meja loket visual 1,06 m (solid diturunkan ke 0,85 supaya gates lolos —
  waive terselubung, jangan diulang); (C) arloji y 1,30 tampil DI ATAS topi Bara
  di MS/CU (f0260/f1430/f1620) — turunkan ke y ~1,00 + offset z 0,10, update
  4 rect ECU.
- LOLOS: ECU arloji (95% lebar, jarum 5), ECU jam 04:12 (digital BESAR), ECU MACET
  + "10 THN" + ekspresi kaget, over-shoulder korban1, CU bossRage marah + keringat,
  CU Bara end happy + arloji baru perak; 5 wajah/kostum beda; caption 68 pasangan,
  0 panjang, 0 kata hilang; framing 33 (7/7 ukuran), push 42%, whip 0.
- QC kode (`qc_video.py`) tidak jalan — `cv2` tidak ada di VM.
- Detail lengkap: `workspace/animasi-arloji/v1-kerja/PENILAIAN-v1.md`.
  Putaran v1.1: perbaiki A + B + C, still ulang 8 frame kunci, target 0 GAGAL.

## v1.3 (12 Des 2026) — backdrop struktural, LOLOS gerbang tahap 2
- `set.tsx`: komponen `Backdrop` (4 bukit puncak y 9–10,5 + 19 pohon
  tinggi h 7,4–9,6 di z −7,2..−10,5 + pohon barat/timur) menutup
  horizon kosong utara — wide F1/F4/F16/F19/F22/F28 langit terlihat
  turun dari 30–42% jadi ~2–13%. Bukan solid.
- Meja loket visual diturunkan top 1,06 → 0,84 menyamai solid 0,85 —
  wajah Kondektur UTUH di CU F21 (mata/kumis/mulut/dagu).
- `takes.ts`: F4 el 16, F19 el 16, F22 WS→FS el 18, F28 el 18.
- tsc bersih, gates PASS hard=0 waived=0 warnings=267. 8 still kunci
  scale 0,5 dibaca sendiri: 8 LOLOS 0 GAGAL (full-res OOM di VM jenuh).
  Detail: `workspace/animasi-arloji/v1-kerja/PENILAIAN-v1.3.md`.
  LAYAK upload GitHub + render penuh.
