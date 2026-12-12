# LEMBAR — Arloji Masinis yang Tidak Pernah Telat (stok #11)

**Judul:** Arloji Masinis yang Tidak Pernah Telat **Versi:** v1 **Bahasa:** ID
**Fakta / Fiksi (label fiksi dipasang?):** Fiksi — "Cerita fiktif." di deskripsi unggahan (§7 workflow v2)
**Keluarga potongan:** A long-take **Target durasi:** 54,43 dtk (1.633 frame @30 fps)
**Suara:** DITUNDA (§8); rencana varian 00 (belum pernah dipakai video mana pun)
**Mode tajam:** DIPAKAI untuk render (keputusan L 10 Des 2026 "jangan ada blur, pertajam"); uji standar vs tajam tetap jalan sebagai bukti.
**Dokumen banding + visualisasi:** `workspace/animasi-arloji/concept-banding-visualisasi.md` (ditulis SEBELUM bangun — langkah 1 workflow).

## A. Naskah ringkas

- Hook (1 kalimat): Di stasiun kecil ini, ada arloji yang tidak pernah telat, bahkan saat keretanya belum datang.
- Mekanisme yang diperlihatkan: arloji saku Pak Bara selalu menunjukkan pukul lima — ternyata jarumnya macet di angka lima sejak sepuluh tahun lalu, dan kereta selalu "tepat" karena Pak Bara berangkat mengikuti arloji itu, bukan jam stasiun. Bukti gambar bergerak: ECU arloji (jarum di angka 5) disandingkan dengan jam stasiun (04:12, lalu 06:40) di beat yang sama, kereta tetap berangkat.
- Twist / penutup: Pagi depannya Pak Bara mengganti arloji itu, dan keretanya tetap berangkat pukul lima — tepat sungguhan.
- Klaim → twist → callback: arloji tidak pernah telat → jarumnya macet di angka lima → arloji diganti, kereta tetap tepat waktu.

## B. 19 aspek untuk cerita ini

| # | Aspek | Keputusan untuk cerita ini | Di kit? |
|---|---|---|---|
| 1 | Resolusi | 1080×1920, 30 fps (tetap) | ada |
| 2 | Gerak kamera | Push-in default (14/33, 42%); dolly x23, arc x1, crane 2 (F32 FS end); 0 whip (gaya A) | ada |
| 3 | Pola kamera (keluarga + pola per beat) | Gaya A long-take; 33 framing, 7/7 ukuran (ECU 5, CU 8, MCU 8, MS 3, FS 1, WS 7, EWS 1); snap cut antar zona; travelling lambat hanya di dalam satu zona | ada |
| 4 | Suara (narasi, musik latar, SFX, −14 LUFS — DITUNDA, §8) | DITUNDA; rencana 00 | ditunda |
| 5 | Caption/teks (kata kunci kuning — engine belum ada) | 1–2 kata, putih + outline hitam, pusat ~70% tinggi; kuning BELUM ADA di engine; 68 pasangan CAPS (129 kata, kata terakhir "lima" tampil sendiri) | ada (putih) / bangun (kuning, engine) |
| 6 | Warna (palet 3–5, warna pahlawan, jadwal cahaya) | Teal masinis `#2f8a86` + navy kondektur `#2e3c62` + emas kuningan `#d8b040` + merah bata `#b2391f`; subuh gelap (workshop/MOOD 0,85) → pagi → siang → sore golden → subuh → pagi cerah | ada |
| 7 | Karakter (nama + peran, maks 6) | engineer/Pak Bara (lead, BARU), conductor/Pak Kondektur (penyelidik, BARU), tycoon/Pak Tuan (korban 1, BARU), boss/Pak Bos (korban 2, BARU), pekerja2/Dedi (stoker, figuran, BARU) + bossRage (wajah Bos saat marah — tukar `who`) | salin dari v4 |
| 8 | Kostum (topi + warna + properti tangan per tokoh) | Bara: cap garis biru + rompi teal + kemeja krem; Kondektur: cap navy + setelan navy + kumis + rantai arloji; Tuan: top hat hitam + setelan ungu + kumis; Bos: bowler hitam + rompi emas + kumis; Dedi: cap merah + rompi kuning | ada (rig v4, disalin ke kit kerja) |
| 9 | Aksi karakter (kata kerja per beat) | Berjalan (WS/MS), idle/proud/lookSide (CU/MCU — pose aman Poin 33), memeriksa arloji (lookSide + ECU), mengintip (selidik, worried), menyekop batu bara (Dedi, `push` di MS), tersenyum (end) — lihat §4 concept (tiap kata kerja → aksi di still) | ada |
| 10 | Latar tempat (lokasi utama + pendukung) | 1 dunia stasiun kereta kecil + 4 zona: Z1 peron (papan STASIUN + jam stasiun + bangku), Z2 loket tiket (booth jendela + papan JADWAL), Z3 kabin/depan lokomotif (loko + cerobong + uap), Z4 gudang rel (gudang + tumpukan rel) | ada (KampungWorld) / bangun (peron + loket + loko) |
| 11 | Efek (maks 1–2 besar, di beat mana) | (1) Uap lokomotif — keluar saat kereta berangkat, beat 3/8/9 (steam 0,15 → 1,0 di penjelasan); (2) cahaya subuh gelap vs pagi cerah (TOD workshop ↔ day) | bangun (uap) |
| 12 | Ekspresi wajah (beat puncak) | worried/surprised (korban 1/2), worried (selidik — suspicious/determined mata terpejam, TIDAK dipakai), happy (temu/end), proud (tokoh/penjelasan), confused (semua), angry (Bos marah, bossRage) | ada |
| 13 | Penambahan karakter (siapa, kenapa) | Dedi/stoker figuran — kerumunan 5 orang di semua/end, tiap anggota beda wajah/kostum (Poin 27); bossRage dipakai sebagai wajah Bos saat marah di beat 4 (pola v4: tukar `who`) | ada (v4) |
| 14 | Adegan per shot (beat sheet di bawah) | Lihat D | ada |
| 15 | Properti pahlawan (3–6) | Arloji saku emas (hero), jam stasiun, tiket kereta, papan JADWAL, cerobong lokomotif, sekop + batu bara | bangun |
| 16 | Komposisi (ukuran shot, ruang caption 66–74%) | ECU arloji ≥40% lebar + angka terbaca (Poin 36); wajah 20–55% tinggi; pita caption 65–78% bebas dari wajah/arloji | ada |
| 17 | HD tanpa blur (mode tajam §6.2, tekstur 2048) | Mode tajam DIPAKAI (keputusan L 10 Des 2026); uji standar vs tajam 30 frame sebagai bukti | pakai |
| 18 | Ritme cut (cut/menit target, titik whip/dissolve — dissolve belum ada) | Gaya A, 33 framing, ~1,65 dtk/framing; 0 whip; snap cut antar zona; TANPA dissolve | ada |
| 19 | Grafik HD (daftar label, bar, papan) | Papan "STASIUN" (merah bata), papan "JADWAL" (KERETA 05:00), jam stasiun (angka digital 04:12 / 06:40 / 05:00), label "TIKET", papan "TUTUP", papan "GUDANG" | ada (kit) / bangun (label/jam) |

## C. Tambahan khusus tema

| Aspek tambahan | Keputusan | Di kit? |
|---|---|---|
| Arloji HARUS terbaca angkanya di ECU | WatchProp: muka bundar krem Ø 0,28 m + angka 1–12 + jarum di angka 5 + rantai emas; MeshBasicMaterial supaya terbaca di TOD subuh gelap; rect ECU half-extent [0,14, 0,18, 0,05] | bangun |
| Jam stasiun sebagai bukti visual | StationClockProp di tiang peron: analog + angka digital BESAR; 04:12 (beat 3) dan 06:40 (beat 4) saat arloji 05:00 — kontras ini yang menjelaskan twist (Poin 43) | bangun |
| Uap lokomotif | SteamProp: bola putih transparan dari cerobong; intensitas stage.steam; jauh dari wajah di CU | bangun |
| Salin paket railroad v4 | engineer, conductor, boss, bossRage, tycoon, pekerja2 — pola salin sama seperti Lilin + tambahan: HatKind 'tophat', Look.hatStripe, cabang hatTex 'tophat', BRIM tophat, HAT_TOP/HAT_W tophat (ESTIMASI 0,48/1,2 — lihat KIT_ADDITIONS) | salin |
| Peron + loket dari KampungWorld | Bangku + papan dari kit; booth jendela loket + papan JADWAL + gudang dibangun | bangun |
| Penyelidik = Pak Kondektur (bukan Pak Tuan) | Beat 6 naskah menunjuk Kondektur yang mengintip; Tuan dan Bos hanya korban | — |
| Jam stasiun per beat | 04:50 → 04:55 → 04:12 → 06:40 → 11:20 → 17:45 → 04:30 → 06:40 → 05:00 (dua nilai bukti 04:12/06:40 sesuai konsep; lainnya mengisi waktu cerita) | — |

## D. Beat sheet

| # | Kalimat | Lokasi | Tokoh | Aksi | Ekspresi | Properti | Kamera (gerak + pola) | Transisi | Efek | Grafik |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Di stasiun kecil ini, ada arloji yang tidak pernah telat, bahkan saat keretanya belum datang. | Z1 peron subuh → Z3 lokomotif | Bara, Dedi | idle, lookSide | neutral → proud | arloji, lokomotif | WS peron → MCU Bara → ECU arloji → WS lokomotif | snap | uap tipis, subuh gelap | STASIUN |
| 2 | Arloji itu milik Pak Bara, masinis kereta pukul lima, yang selalu memeriksa jamnya sebelum berangkat. | Z3 kabin pagi | Bara, Dedi | lookSide, push (menyekop) | proud | arloji, sekop | MCU Bara → MS Bara+Dedi → CU arloji | snap | — | — |
| 3 | Pak Tuan datang paling pagi, tapi arloji itu sudah pukul lima, padahal stasiun masih sepi. | Z1→Z2 pagi | Tuan, Bara | berjalan → idle | worried → surprised | arloji + jam stasiun 04:12 | WS travelling → CU Tuan → ECU jam stasiun → MCU over-shoulder Bara | snap | — | JADWAL |
| 4 | Pak Bos datang lebih pagi, arloji itu tetap pukul lima, padahal loket masih terkunci rapat. | Z2 pagi | Bos (bossRage saat marah), Bara | berjalan → idle | worried → angry | arloji + loket terkunci (TUTUP) | MS travelling → CU Bos (bossRage) → ECU arloji → MCU Bos+Bara | snap | — | TUTUP |
| 5 | Semua penumpang heran, hanya arloji itu yang selalu tepat, tidak ada yang tahu sebabnya. | Z1 siang | 5 penumpang | idle, lookSide | confused/worried | arloji | WS penumpang → MCU Bara → CU arloji | snap | — | — |
| 6 | Pak Kondektur mengintip dari jendela loket, dan melihat satu hal yang aneh sekali. | Z2→Z4 sore golden | Kondektur, Bara | idle, mengintip | worried → surprised | loket, arloji | WS loket → WS over-shoulder Kondektur → CU Kondektur | snap | golden | — |
| 7 | Ternyata jarum arloji Pak Bara macet di angka lima, sejak sepuluh tahun yang lalu. | Z3 subuh | Bara | idle | worried → surprised → happy | arloji macet (MACET/10 THN) | EWS → CU low-angle → ECU arloji MACET → MCU Bara | snap | uap | MACET |
| 8 | Yang membuat kereta selalu tepat bukan arlojinya, tapi Pak Bara yang berangkat mengikuti arloji itu. | Z1 pagi | Bara, Kondektur, Tuan | idle, walk | proud → happy | arloji + jam stasiun 06:40 | MCU Bara → CU Kondektur → WS kereta berangkat → MCU Bara | snap | uap besar | — |
| 9 | Pagi depannya Pak Bara mengganti arloji itu, dan keretanya tetap berangkat pukul lima. | Z1→Z3 pagi cerah | Bara + 4 penumpang | idle, present, happy | happy | arloji baru (perak) | MS peron → ECU arloji baru → FS grup → CU Bara | snap | uap | STASIUN |

## E. Daftar bangun (celah) dan prioritas

1. WatchProp + StationClockProp (hero video ini; angka terbaca, jarum di 5) — prioritas 1.
2. Salin engineer/conductor/boss/bossRage/tycoon/pekerja2 dari kit v4 ke kit kerja — prioritas 1 (pola Lilin + tophat/hatStripe).
3. Peron + loket booth + papan STASIUN/JADWAL (identitas stasiun) — prioritas 1.
4. LocomotiveProp (primitif, bukan streetcar) + SteamProp — prioritas 2.
5. TicketProp + sekop/batu bara + bangku peron + gudang — prioritas 3.
6. Uji mode tajam §6.2 (standar vs tajam, 30 frame + still) — bagian dari gerbang tahap 1–2.

## F. Audit variasi (anti-bosan) dan visualisasi

Bandingkan dengan tiga video terakhir sebelum membangun.

| Aspek | Lilin #10 | Kunci #9 | Pesulap v9.3 #4 | Video ini (#11) | Beda? |
|---|---|---|---|---|---|
| Dunia / tempat | gereja kampung | bengkel motor | pasar malam | stasiun kereta + rel | ya |
| Tokoh (siluet, topi, warna) | preacher fedora, pekerja caping, clerk bowler, sedyatmo peci | mechanic topi oranye, youngman, woman, kid | magee topi sulap, shopper, youngwoman | engineer cap garis + rompi teal, conductor navy + kumis, tycoon top hat, boss bowler emas — **semua wajah baru** | ya |
| Palet + warna pahlawan | ungu + emas + cokelat kayu | oranye + hijau lumut + abu baja | oranye lampu + biru malam | teal + navy + emas kuningan + merah bata | ya |
| Tanda tangan kamera | gaya B hard-cut, 1 whip | gaya A long-take, 0 whip | gaya B, 1 whip | gaya A long-take, 0 whip (beda dari video terakhir, Pesulap B) | ya |
| Kulit grafik 2D | papan GEREJA ungu, RUMAH ANDI | papan BENGKEL oranye | papan SULAP MAGEE | papan STASIUN merah bata, JADWAL, jam stasiun | ya |
| Efek dan motif suara | api lilin mati → menyala | kunci berpindah tangan (malam) | benda keluar dari topi | uap lokomotif + jam macet; suara rencana 00 (ditunda) | ya |

☐ Lembar tokoh + palet ditunjukkan ☐ Denah set ditunjukkan ☐ Storyboard ditunjukkan
(Diisi Al sendiri untuk stok — tidak ada gerbang persetujuan pengguna.)

## G. Gerbang (stok: diisi Al sendiri)

☐ Banding 47 poin + segi lainnya ditulis (concept-banding-visualisasi.md) ☐ Audit variasi + visualisasi selesai ☐ Daftar bangun OK ☐ Gates lolos (hard=0) ☐ v1 diperiksa (still 1080p + penilaian per beat) ☐ Uji standar vs tajam + SHA dicatat

## H. Risiko yang sudah dicatat sebelum bangun (jujur, bukan janji)

1. **Topi `tophat`** — v4 sendiri TIDAK punya entri HAT_TOP/HAT_W untuk tophat (bug laten yang sama seperti bowler dulu). Nilai 0,48/1,2 adalah ESTIMASI dari geometri hatTex v4 + BRIM — gates + still CU tycoon wajib membuktikan mahkota tidak terpotong / tidak NaN.
2. **bossRage "wajah ungu" TIDAK terlihat** — kepala semua karakter adalah bola putih (FACE '#fdf9f6'); skin hanya dipakai telinga samping + lengan besar. Marah dibaca lewat expr 'angry' + keringat, bukan warna wajah. Jangan klaim wajah ungu di laporan visual.
3. **"Lebih pagi" vs 06:40** — naskah beat 4 berkata Pak Bos "datang lebih pagi" tapi jam stasiun menunjukkan 06:40 (lebih siang dari 04:12 beat 3). Naskah dipakai persis; kontradiksi dicatat, bukan diubah sepihak.
4. **Jam stasiun vs arloji** — kontras waktu (04:12 / 06:40 vs 05:00) harus terbaca angkanya di frame, bukan hanya di naskah; bila angka jam stasiun tidak terbaca di still, perbesar propnya sebelum lanjut GitHub (Poin 36 berlaku untuk prop bukti juga).
5. **Uap** — efek baru; bila uap menutupi wajah di CU, kecilkan atau pindahkan (aturan §3.7 soal gumpalan di depan kamera).
6. **Badan tetap lidi (Poin 32)** — batas engine yang sama seperti 10 video sebelumnya; variasi dibawa lewat siluet kostum berisi (rompi teal, setelan navy, top hat) dan pola, bukan klaim rig baru.
7. **Poin 34 keras:** wide >25% kosong = GAGAL — perbaiki staging dulu, jangan lanjut ke GitHub, jangan lapor "sebagian lolos".
8. **Aksi nol = GAGAL** (Pesulap v9.3): tiap kata kerja harus terlihat di still beat-nya.

## I. Log versi

| versi | tanggal | perubahan | hasil gates / qc_video | catatan |
|---|---|---|---|---|
| v1 | 11 Des 2026 | Konsep + LEMBAR + story pertama (33 framing); salin railroad v4; WatchProp + StationClockProp + LocomotiveProp + SteamProp + LoketBooth | tsc bersih; gates v1 FAIL hard=817 → diperbaiki (lihat bawah) | — |
| v1.1 | 11 Des 2026 | Perbaikan gates (tanpa ubah naskah): Bara tokoh/temu [2/3, 6,4] → [−2, 5,2], teleport penjelasan [6, 6,6] → [−1, 5,2], Tuan over-shoulder → (20,5, 5,65) offset 0,45 m, Bos → z 7,5, Bara korban2 tiba pada "tetap", Kondektur → [−14, 5,5] + Bara selidik → [−15,5, 5,9], WS selidik az 45 → 30, CU temu "Ternyata" → "Pak" (EWS sempat mati), lokomotif keluar dari solids (prop), bangku 1 → z 4,0–4,6, counter solid 1,0 → 0,85; rect arloji ikut posisi Bara baru | tsc bersih; **gates PASS hard=0 waived=0 warnings=218** (EDGE lunak: ECU arloji + over-shoulder + MS end) | Test render 30 frame standar + tajam: (diisi setelah render) |
