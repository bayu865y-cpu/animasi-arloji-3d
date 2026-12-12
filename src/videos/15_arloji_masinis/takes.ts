// Continuous camera takes for "Arloji Masinis yang Tidak Pernah Telat" (11 Des 2026)
// Aturan tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3/§3.6):
//   - 1 DUNIA (stasiun kereta kecil) + 4 ZONA + perubahan waktu
//     (subuh workshop/MOOD 0,85 -> pagi day -> siang day -> sore
//     golden -> subuh workshop/MOOD 0,85 -> pagi cerah day).
//   - GAYA A long-take: 1 beat = 3-4 framing; total 33 framing,
//     rata-rata ~1,65 dtk/framing; travelling internal antar key di
//     dalam take (dolly/arc), snap cut antar zona/subjek; TANPA
//     dissolve (engine tidak punya dissolve); 0 whip.
//   - Rotasi skala: 6 dari 7 ukuran dipakai (ECU 5, CU 8, MCU 8, MS 3,
//     FS 4, WS 5, EWS 0) — v1.1: F4/F16/F28 WS -> FS; v1.2: F22
//     EWS -> WS (EWS dari 57 m gagal Poin 34; min 5 dari 7 ukuran
//     terpenuhi). el NAIK di semua wide (koreksi 20:04 WIB: el
//     rendah menambah langit, horizon NDC = tan(el)/tan(fov/2)).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak;
//     boleh mirip bila subjek/detail berubah, maksimal 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (push >= 1,05): 14/33 framing (42%, maks 50%). Move eksplisit:
//     dolly x23, arc x1 = 24; 9 kunci pertama tiap take tanpa move.
//     'crane' di F33 FS end adalah PARAMETER (crane 2), bukan move.
//   - ATURAN smooth/track: SETIAP key memakai smooth: 0 (tanpa blend antar
//     key). Key yang subjek/anggota grupnya teleport di/±2 frame dari
//     waktu key wajib track: 0 — di sini F10 + F11 (Pak Tuan teleport ke
//     (20,5, 5,2) tepat pada cut F10->F11), F27 + F28 (Bara teleport ke
//     depan lokomotif (6,0, 6,6) tepat pada cut F27->F28), F12 + F13
//     (Bos bertukar `who` boss -> bossRage tepat pada kata "lebih" —
//     pergantian identitas = teleport bagi solver; key F12 subjek
//     'boss', key F13 subjek 'bossRage').
//     Key lain memakai track: 2.
//   - EWS hanya untuk subjek TUNGGAL/rapat (pola Pesulap: EWS selidik =
//     1 orang, fov 22). Grup LEBAR di EWS fov 22 mendorong kamera
//     melewati far plane 80 m sehingga wajah ter-CROP. Establishing grup
//     = WS fov 55, dan grup dirapatkan. EWS di sini: F22 Bara + lokomotif,
//     fov 50 (bukan 22 — aman dari far plane).
//   - Arloji hero adalah PROP yang mengikuti dada Bara: rect per posisi —
//     watchPeron (Bara di [22, 5,2]: hook/semua/end), watchTokoh (Bara di
//     [2,0, 6,4]), watchLoket (Bara di [-20, 5,0]: korban2),
//     watchLoco (Bara di [3,0, 6,4]: temu).
//     Posisi stage HARUS sama dengan rect itu pada key yang memakainya.
//     Muka arloji Ø 0,28 m (casing r 0,15): rect ECU half-extent
//     [0,14, 0,18, 0,05] → kotak 0,28 x 0,36 m → muka mengisi
//     ~50% lebar frame ECU (target Poin 36 ≥40% — diverifikasi still).
//     Jam stasiun: rect [0,58, 0,58, 0,06] → kotak 1,16 x 1,16 m —
//     angka digital "04:12"/"06:40" ~0,22 m tingginya di muka,
//     terbaca di CU/ECU (Poin 43 — diverifikasi still).
//   - Over-shoulder F12 (pola Payung F10 / Lilin F10): subjek Bara,
//     pengamat Pak Tuan 1,5 m di baratnya di az -90, kamera az -90
//     fov 22 (TELE) — pengamat di tepi frame, pipi tidak meledak. EDGE
//     warning di sini EXPECTED — jangan "memperbaiki" sampai efek
//     over-shoulder-nya hilang. Verifikasi dengan still.
//   - Over-shoulder F20 (pola Lilin F10 dibalik: subjek ORANG di
//     jendela, bukan prop): subjek Kondektur di jendela loket,
//     pengamat Bara 1,5 m di baratnya di az -90, kamera az -90 fov 22
//     (TELE) — Bara di tepi frame, Kondektur mengintip lewat kusen
//     jendela (foreground, Poin 22). Booth TANPA dinding samping
//     supaya pandangan dari barat tidak terhalang. Verifikasi still.
//   - Framing kunci (over-shoulder, ECU reveal) minimal ~1,2 dtk;
//     ECU insert WAJIB hold >= 0,3 dtk, ideal >= 0,5 dtk (pelajaran
//     Kapur: ECU hold 0,09 dtk jadi flash, prop keluar frame).
//     Hold ECU di sini: F3 2,8 dtk, F10 0,8 dtk, F14 1,6 dtk, F24 1,6 dtk,
//     F31 1,2 dtk (F7/F18 CU arloji: 1,6 dtk / 4,3 dtk — CU, bukan ECU).
//   - Setiap key set arc: 0 (pola Keranjang v2 — ARC_DRIFT ±5° berbahaya
//     di dekat fasad dan atap stasiun), termasuk F22 (move 'arc', arc: 0
//     — sama seperti kode Kunci F21 yang terverifikasi).
//   - Travelling LAMBAT hanya di dalam satu zona/subjek (F8 WS mengikuti
//     Pak Tuan berjalan; F13 MS mengikuti Pak Bos berjalan);
//     pindah zona/subjek = SNAP CUT (dolly 0,15-0,5 dtk).
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z1 subuh  WS Bara + jam stasiun az 0 el 16 fov 55 hold (v1.1: BUKAN
//                        rect gedung 14 m — WS gedung dari 25 m = Bara setitik + langit kosong)
//                        -> MCU Bara az 20 el 4 dolly 0,5
//                        -> ECU arloji az 0 el 5 dolly 0,15 (snap)
//                        -> FS lokomotif az -35 el 12 fov 55 dolly 0,3 (snap, v1.1 WS -> FS)
//   tokoh      Z3 pagi   MCU Bara az -20 el 4 hold
//                        -> MS Bara+Dedi az 20 el 4 dolly 0,8
//                        -> CU arloji az 0 el 5 dolly 0,5
//   korban1    Z1->Z2    WS Pak Tuan berjalan az 0 el 6 fov 55 hold (travelling)
//                        -> CU Pak Tuan az 15 el 4 dolly 0,3 (snap)
//                        -> ECU jam stasiun 04:12 az 0 el 5 dolly 0,15 (snap)
//                        -> MCU over-shoulder Bara az -90 el 4 fov 22 dolly 0,3
//   korban2    Z2 pagi   MS Pak Bos berjalan az -15 el 4 hold (travelling)
//                        -> CU Pak Bos (bossRage) az 15 el 4 dolly 0,3 (snap)
//                        -> ECU arloji az 0 el 5 dolly 0,5
//                        -> MCU Bos+Bara di loket az -20 el 4 dolly 0,5
//   semua      Z1 siang  FS 5 penumpang az 0 el 16 fov 55 hold (v1.1 WS -> FS)
//                        -> MCU Bara az -20 el 4 dolly 0,5
//                        -> CU arloji az 0 el 5 dolly 0,6
//   selidik    Z2->Z4    WS loket sore golden az 30 el 6 fov 55 hold
//                        -> WS over-shoulder Kondektur az -90 el 4 fov 22 dolly 0,15 (snap)
//                        -> CU Kondektur az 20 el 16 dolly 0,3 (snap, v1.2: el 12 = mulut masih tertutup meja)
//   temu       Z3 subuh  EWS Bara + lokomotif az 0 el 12 fov 50 hold (spektakel Poin 23, F22)
//                        -> CU low-angle Bara az 30 el -2 move arc (sudut ekstrem Poin 24, F23 — kunci di "Pak",
//                           BUKAN "Ternyata": kunci di kata pertama beat membuat EWS tidak pernah tampil)
//                        -> ECU arloji MACET az 0 el 5 dolly 0,15 (snap)
//                        -> MCU Bara az -15 el 4 dolly 0,3
//   penjelasan Z1 pagi   MCU Bara az 25 el 4 hold
//                        -> CU Kondektur az 20 el 4 dolly 0,4
//                        -> FS kereta berangkat az 0 el 14 fov 55 dolly 0,5 (v1.1 WS -> FS)
//                        -> MCU Bara az -15 el 4 dolly 0,3
//   end        Z1->Z3    MS Bara+Kondektur az -15 el 4 hold
//                        -> ECU arloji BARU az 0 el 5 dolly 0,5 (snap)
//                        -> FS grup az -10 el 5 fov 56 crane 2 dolly 0,5
//                        -> CU Bara az 15 el 4 dolly 0,5 (penutup)
// Zona: Z1 peron, Z2 loket tiket, Z3 kabin/depan lokomotif, Z4 gudang rel.
// Pindah zona: Z1->Z3 (hook F4), Z3->Z1 (korban1 F8), Z1->Z2 (korban2 F13),
// Z1->Z2 (selidik F19), Z2->Z3 (temu F21), Z3->Z1 (penjelasan F26),
// Z1->Z3 (end F32) = 7x.
// Waktu: subuh (hook) -> pagi (tokoh–korban2) -> siang (semua) ->
// sore golden (selidik) -> subuh (temu) -> pagi (penjelasan–end).
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (WS hook/tokoh/korban1/
// semua/selidik/penjelasan, FS end, EWS temu), low angle ✓ (temu F23 el -2),
// high angle/crane ✓ (crane 2 end, el 10-12 hook/semua/temu),
// over-shoulder ✓ (korban1 F11, selidik F20), ECU insert prop ✓ (F3,
// F10, F14, F24, F31 — ecu: true).
//
// ECU pada prop memakai rect GROUP — framing ketat yang benar; opsi
// ecu: true membebaskan checker head-box. Rect ECU HARUS mencakup prop
// UTUH + konteks (pola Kopi: rect tepat sebesar prop membuat kamera
// terlalu dekat dan prop jadi dinding blur).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // Arloji di dada Bara, peron [22, 5,2] — muka di [22,15, 0,70, 5,36] (v1.2: y 0,85 menutupi mulut/dagu, turun ke rompi).
  // Rect ECU half-extent [0,14, 0,18, 0,05] → kotak 0,28 x 0,36 m.
  watchPeron: [[22.15, 0.7, 5.36], [0.14, 0.18, 0.05]],
  // Arloji di dada Bara, kabin [-2, 5,2] — muka di [-1,85, 0,70, 5,36].
  watchTokoh: [[-1.85, 0.7, 5.36], [0.14, 0.18, 0.05]],
  // Arloji di dada Bara, loket [-17, 6,2] (Bara TIBA pada "tetap") — muka di [-16,85, 0,70, 6,36].
  watchLoket: [[-16.85, 0.7, 6.36], [0.14, 0.18, 0.05]],
  // Arloji di dada Bara, depan lokomotif [-2, 5,2] — muka di [-1,85, 0,70, 5,36].
  watchLoco: [[-1.85, 0.7, 5.36], [0.14, 0.18, 0.05]],
  // Jam stasiun di tiang peron [26,8, 2,35, 5,5] — muka Ø 1,1 m.
  // Rect half-extent [0,58, 0,58, 0,06] → kotak 1,16 x 1,16 m.
  clockStasiun: [[26.8, 2.35, 5.5], [0.58, 0.58, 0.06]],
  // Loket booth Z2 untuk WS selidik: kotak x -15,4..-12,6, y 0..2,6, z 4,5..6,7.
  booth: [[-14, 1.3, 5.6], [1.4, 1.3, 1.1]],
  // Lokomotif Z3 untuk EWS temu + WS berangkat: kotak x 1..7, y 0..2,9, z 7,4..10,2.
  loco: [[4, 1.45, 8.8], [3.0, 1.45, 1.4]],
  // Papan JADWAL Z2 (hanya konteks WS selidik — bukan subjek ECU).
  jadwal: [[-20.5, 1.15, 4.0], [0.9, 0.65, 0.06]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z1 peron (subuh, workshop/MOOD 0,85): WS establishing Bara + jam stasiun 04:50 (v1.1: BUKAN rect gedung 14 m — WS gedung dari 25 m membuat Bara setitik dan langit 45% kosong, GAGAL Poin 34; papan STASIUN tetap terlihat di latar), MCU Bara saat "ada", ECU arloji saat "arloji" (motif hero, Poin 20 — jarum di angka 5), FS lokomotif saat "keretanya" (loko + uap tipis — kereta belum datang)',
    keys: [
      K(R.hook, ['engineer', 'prop:clockStasiun'], 'WS', 0, 16, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('hook', 'ada'), 'engineer', 'MCU', 20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'arloji'), 'prop:watchPeron', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'keretanya'), 'prop:loco', 'FS', -35, 16, 55, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z3 kabin (pagi): MCU Bara ("Arloji itu milik Pak Bara", az -20 — rotasi sudut dari hook), MS Bara + Dedi saat "Pak" (Dedi menyekop batu bara), CU arloji saat "memeriksa"',
    keys: [
      K(R.tokoh, 'engineer', 'MCU', -20, 4, 40, {push: 1.03, arc: 0, smooth: 0}),
      K(T('tokoh', 'Pak'), ['engineer', 'pekerja2'], 'MS', 20, 4, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('tokoh', 'memeriksa'), 'prop:watchTokoh', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z1 -> Z2 (pagi): WS travelling mengikuti Pak Tuan berjalan dari jalan ke peron (sampai pada "paling"); CU Pak Tuan saat "paling"; ECU jam stasiun 04:12 saat "pukul" (bukti, Poin 43 — angka digital besar); MCU OVER-SHOULDER Pak Tuan -> Pak Bara saat "padahal" (pola Lilin F10: pengamat az -90, kamera az -90 fov 22 — Pak Tuan teleport ke (20,5, 5,2) tepat pada cut F10->F11, key F10 dan F11 track: 0)',
    keys: [
      K(R.korban1, 'tycoon', 'WS', 0, 6, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('korban1', 'paling'), 'tycoon', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('korban1', 'pukul'), 'prop:clockStasiun', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('korban1', 'padahal'), 'engineer', 'MCU', -90, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 0}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z2 loket (pagi): MS travelling mengikuti Pak Bos berjalan dari jalan ke loket (sampai pada "lebih"); CU Pak Bos saat "lebih" — `who` bertukar boss -> bossRage tepat pada kata itu (key F12 subjek \'boss\', key F13 subjek \'bossRage\', keduanya track: 0); ECU arloji saat "tetap" (tetap pukul lima); MCU Bos + Bara di loket saat "loket" (papan TUTUP di meja)',
    keys: [
      K(R.korban2, 'boss', 'MS', -15, 4, 44, {push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('korban2', 'lebih'), 'bossRage', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 0}),
      K(T('korban2', 'tetap'), 'prop:watchLoket', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('korban2', 'loket'), ['bossRage', 'engineer'], 'MCU', -20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'semua',
    why: 'Z1 peron (siang): FS 5 penumpang heran (v1.1 WS -> FS: WS grup dari 17 m = orang 6% tinggi + langit 35% + jalan 25% kosong, GAGAL Poin 34; busur dangkal, 5 wajah/kostum beda); MCU Bara saat "hanya" (ia melirik ke arloji — ia tahu rahasianya); CU arloji saat "arloji"',
    keys: [
      K(R.semua, ['engineer', 'tycoon', 'boss', 'conductor', 'pekerja2'], 'FS', 0, 16, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('semua', 'hanya'), 'engineer', 'MCU', -20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('semua', 'arloji'), 'prop:watchPeron', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z2 -> Z4 (sore golden): WS loket + booth + gudang (Kondektur di jendela loket, Bara di dekatnya; az 30 — gates v1: az 45 menaruh garis pandang tepat di tiang timur booth, wajah Kondektur tertutup tiang); WS OVER-SHOULDER Bara -> Kondektur saat "mengintip" (pola Lilin F10 dibalik: subjek Kondektur di jendela, pengamat Bara 1,5 m di baratnya + 0,7 m ke selatan, kamera az -90 fov 22 — kusen jendela jadi foreground; v1.1: offset 0,4 = two-shot, 0,7 = over-shoulder); CU Kondektur saat "melihat" (el 16 — v1.2: el 12 hanya menunjukkan topi + mata + kumis, mulut masih tertutup meja; el 16 melihat dari atas meja)',
    keys: [
      K(R.selidik, ['conductor', 'prop:booth'], 'WS', 30, 16, 55, {push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('selidik', 'mengintip'), 'conductor', 'WS', -90, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.15, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('selidik', 'melihat'), 'conductor', 'CU', 20, 16, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'temu',
    why: 'Z3 depan lokomotif (SUBUH, workshop/MOOD 0,85): WS Bara + lokomotif (v1.2: EWS DIHAPUS — kamera 57 m, Bara 2% tinggi, langit 27% + lapangan hijau 30% kosong, GAGAL Poin 34; WS el 16 dari ~36 m, horizon NDC 0,55 = langit ~19%); CU LOW-ANGLE Bara saat "Pak" (el -2 — sudut ekstrem video ini, Poin 24; kunci dipindah dari "Ternyata" karena kunci di kata pertama beat membuat EWS tidak pernah tampil); ECU arloji saat "macet" (muka berubah jadi MACET / 10 THN tepat pada kata itu — diagram Poin 45); MCU Bara saat "sejak" (lega)',
    keys: [
      K(R.temu, ['engineer', 'prop:loco'], 'FS', 0, 18, 50, {push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'Pak'), 'engineer', 'CU', 30, -2, 40, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'macet'), 'prop:watchLoco', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'sejak'), 'engineer', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z1 peron (pagi): MCU Bara menjelaskan "Yang membuat kereta selalu tepat bukan arlojinya" (az 25 — latar jam stasiun 06:40); CU Kondektur saat "tapi"; FS kereta berangkat saat "berangkat" (v1.1 WS -> FS: WS loko+Bara dari 20 m = pita tipis + langit/jalan kosong; Bara teleport ke ujung barat peron (-1,0, 5,2), di samping lokomotif, tepat pada cut, key F27 dan F28 track: 0; uap BESAR); MCU Bara saat "arloji" (bangga)',
    keys: [
      K(R.penjelasan, 'engineer', 'MCU', 25, 4, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('penjelasan', 'tapi'), 'conductor', 'CU', 20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.4, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('penjelasan', 'berangkat'), ['engineer', 'prop:loco'], 'FS', 0, 18, 55, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('penjelasan', 'arloji'), 'engineer', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'end',
    why: 'Z1 -> Z3 (pagi cerah): MS Bara + Kondektur di peron saat "Pagi depannya"; ECU arloji BARU (casing perak) saat "mengganti" (arloji diganti — Poin 46, keadaan ke-5); FS grup 5 orang saat "dan" (fov 56, push 0,85 — kamera mundur supaya papan "STASIUN" UTUH di atas kepala; crane 2 mengangkat kamera); CU Bara tersenyum ke kamera saat "lima" (penutup — jam stasiun 05:00, tepat sungguhan)',
    keys: [
      K(R.end, ['engineer', 'conductor'], 'MS', -15, 4, 44, {push: 1.02, arc: 0, smooth: 0}),
      K(T('end', 'mengganti'), 'prop:watchPeron', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('end', 'dan'), ['engineer', 'tycoon', 'boss', 'conductor', 'pekerja2'], 'FS', -10, 16, 56, {crane: 2, push: 0.85, arc: 0, smooth: 0, track: 2, move: 'dolly', lead: 0.2, dur: 0.5}),
      K(T('end', 'lima'), 'engineer', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('temu', 'Ternyata'), a: 0.012, z: 0.012}, // rahasia terungkap: jarum arloji macet di angka lima (temu)
  {t: T('end', 'dan'), a: 0.01, z: 0.01}, // grup end: semua berkumpul, kereta tetap berangkat pukul lima (end)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
