// stage.ts — Arloji Masinis yang Tidak Pernah Telat (11 Des 2026)
// 3D Engine v1 · 1 DUNIA (stasiun kereta kecil, KampungWorld,
// fasad "LOKET" + "STASIUN" merah bata + lokomotif uap + rel) +
// 4 ZONA + perubahan waktu (subuh workshop/MOOD 0,85 -> pagi day
// -> siang day -> sore golden -> subuh workshop/MOOD 0,85 ->
// pagi cerah day).
// Zona: Z1 peron (STASIUN + jam stasiun + bangku + lampu), Z2
// loket tiket (booth jendela loket + papan JADWAL), Z3 kabin /
// depan lokomotif (loko + uap + batu bara + sekop), Z4 gudang rel
// / jalan depan stasiun (gudang + tumpukan rel).
//
// Peta dunia (KampungWorld): fasad loket x -29..-19 (z 1,2..1,7,
// papan "LOKET" di z 1,73 y 2,45), trotoar z 0..12, jalan z
// 12..21,2, STASIUN x 15..29 (muka selatan terbuka, papan
// "STASIUN" di z 5,52 y 3,0, meja tunggu di z 2,6..3,2), rel di
// z 7,6..10,0, lokomotif di x 1..7, z 8,8.
//
// Arloji saku emas hero: mengikuti dada Bara (watch.p = posisi
// Bara + [0,15, 0,70, +0,16]) — dada/rompi, BUKAN dahi.
// v1.1 (11 Des 2026): y 1,30 SALAH — karakter hanya ~1,35 m
// (mata y 1,09); arloji di 1,30 menempel topi Bara di semua
// still lebar (f260/f1430/f1580/f1620). Turun ke 0,85.
// v1.2: 0,85 MASIH SALAH — kepala bola r ~0,27, dagu y ~0,82;
// arloji di 0,85 (rentang 0,71-0,99) menutupi mulut + dagu
// Bara di MS f260 dan CU f1620. Dada/rompi di y ~0,70
// (rentang 0,56-0,84, di bawah dagu, di atas ikat pinggang).
// Muka arloji: angka 1–12 + jarum di angka 5 (selalu pukul lima);
// di temu, muka berubah jadi varian "MACET / 10 THN" tepat pada
// kata "macet" (diagram Poin 45); di end, arloji diganti yang
// BARU (casing perak) tepat pada kata "mengganti" (Poin 46).
// Jam stasiun (clockShow): 04:50 hook → 04:55 tokoh → 04:12
// korban1 → 06:40 korban2 → 11:20 semua → 17:45 selidik → 04:30
// temu → 06:40 penjelasan → 05:00 end (tepat sungguhan).
// CATATAN JUJUR (naskah persis, konsep §H): beat 4 berkata Pak Bos
// "datang lebih pagi" tapi jam stasiun menunjukkan 06:40 — lebih
// SIANG dari 04:12 beat 3. Kontradiksi kata vs angka ini dibiarkan
// apa adanya (naskah tidak diubah); yang bercerita adalah kontras
// angka 04:12 / 06:40 vs arloji 05:00.
//
// Pemeran (paket railroad v4, disalin 11 Des 2026 — wajah BARU,
// bukan Lilin/Kunci/Pesulap): engineer = Pak Bara (utama, cap
// garis biru + rompi teal); conductor = Pak Kondektur (penyelidik,
// cap navy + setelan navy + kumis); tycoon = Pak Tuan (korban 1,
// top hat + jas ungu + kumis); boss = Pak Bos (korban 2, bowler +
// rompi emas + kumis; bossRage = wajah Bos saat marah — tukar
// `who` pada kata "lebih", pola v4); pekerja2 = Dedi si stoker
// (figuran, cap merah + rompi kuning).
// CATATAN JUJUR bossRage: di engine, kepala semua karakter adalah
// bola putih (FACE '#fdf9f6'); Look.skin hanya dipakai untuk
// telinga tampak samping + lengan besar — jadi "wajah ungu" v4
// TIDAK terlihat di render. Marah dibaca lewat expr 'angry' +
// keringat + pose, bukan warna wajah (lihat KIT_ADDITIONS).
// Poin 33: CU/MCU HANYA idle/proud/lookSide; pose `talk` DILARANG
// di CU/MCU; `talk: true` (viseme mulut) terpisah dan tetap boleh.
// Aksi 'walk' hanya di WS/MS (bukan CU/MCU). 'present' hanya di
// MS/WS ke atas + dibuktikan still.
import {TOTAL, shotAt, W, cl, sm01} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** arloji hero di dada Bara + keadaan (macet / baru diganti) */
  watch: {p: [number, number, number]; isNew: boolean; jammed: boolean};
  /** jam stasiun sebagai bukti ("04:12" / "06:40" / "05:00") */
  clockShow: string;
  /** uap lokomotif 0..1 (kecil di hook, besar saat berangkat) */
  steam: number;
  /** papan TUTUP di loket — hanya saat loket terkunci (korban2) */
  tutup: boolean;
};

type V3 = [number, number, number];

// Pergerakan berjalan: lerp garis lurus selama [a, b] (lf lokal).
function walkP(x0: number, z0: number, x1: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u];
}

// Posisi Bara per beat (arloji mengikuti dadanya).
const BARA_PERON: V3 = [22, 0, 5.2];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 5;
  let clockShow = '04:50';
  let steam = 0.2;
  let tutup = false;
  let bara: V3 = BARA_PERON;
  let jammed = false;
  let isNew = false;

  if (shot === 'hook') {
    // Z1 peron (subuh gelap, workshop/MOOD 0,85) + Z3 lokomotif:
    // WS peron (Bara + STASIUN + jam stasiun + bangku, stasiun
    // masih sepi); MCU Bara saat "ada"; ECU arloji saat "arloji"
    // (motif hero, Poin 20 — jarum di angka 5); WS lokomotif saat
    // "keretanya" (loko + uap tipis, kereta belum datang).
    clock = 4.83;
    clockShow = '04:50';
    steam = 0.25;
    bara = BARA_PERON;
    P.push(
      {
        who: 'engineer', p: bara,
        talk: lf >= W('hook', 'arloji'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('hook', 'arloji'), 'lookSide', 'proud'], [W('hook', 'telat,'), 'idle', 'proud']]),
      },
      {who: 'pekerja2', p: [0.5, 0, 6.2], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'tokoh') {
    // Z3 kabin (pagi): MCU Bara ("Arloji itu milik Pak Bara");
    // MS Bara + Dedi saat "Pak" (Dedi menyekop batu bara — aksi
    // `push` di MS); CU arloji saat "memeriksa".
    // Bara di [-2, 5,2] (gates v1: [2, 6,4] menaruh kamera +z di
    // DALAM kotak lokomotif — kamera MCU/MS/CU menembus boiler).
    clock = 4.92;
    clockShow = '04:55';
    steam = 0.15;
    bara = [-2.0, 0, 5.2];
    P.push(
      {
        who: 'engineer', p: bara,
        talk: lf >= W('tokoh', 'memeriksa'),
        ...seq(lf, [[0, 'idle', 'proud'], [W('tokoh', 'memeriksa'), 'lookSide', 'proud'], [W('tokoh', 'berangkat.'), 'idle', 'proud']]),
      },
      {
        who: 'pekerja2', p: [-0.5, 0, 6.9],
        ...seq(lf, [[0, 'push', 'neutral'], [W('tokoh', 'berangkat.'), 'idle', 'neutral']]),
      },
    );
  } else if (shot === 'korban1') {
    // Z1 -> Z2 (pagi): WS travelling mengikuti Pak Tuan berjalan
    // dari jalan ke peron (sampai pada "paling"); CU Pak Tuan saat
    // "paling" (kaget — arloji sudah pukul lima); ECU jam stasiun
    // 04:12 saat "pukul" (bukti, Poin 43); MCU OVER-SHOULDER Pak
    // Tuan -> Pak Bara saat "padahal" (pola Payung F10 / Lilin F10:
    // pengamat 1,5 m di barat subjek + 0,45 m ke selatan dari sumbu
    // pandang, kamera az -90 fov 22 — pengamat di tepi frame, bukan
    // menutupi subjek. Lebar pipi+topi ~0,31 m (diukur diag2):
    // offset 0,30 menaruh pipi dekat Tuan TEPAT di tengah frame
    // (FGBLOCK 51%); 0,45 menaruh tepi pipi di NDC ~0,43-0,51,
    // aman dari anchor di semua jarak kamera.
    // Pak Tuan teleport ke (20,5, 5,65) tepat pada cut, key track: 0).
    clock = 4.2;
    clockShow = '04:12';
    steam = 0.2;
    bara = BARA_PERON;
    const tuanP = walkP(8.0, 11.0, 20.0, 5.6, 0, W('korban1', 'paling'), lf);
    const diPeron = lf >= W('korban1', 'padahal');
    P.push(
      {
        who: 'tycoon', p: diPeron ? [20.5, 0, 5.65] : tuanP,
        talk: lf >= W('korban1', 'paling'),
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [W('korban1', 'paling'), 'idle', 'worried'],
          [W('korban1', 'padahal'), 'idle', 'surprised'],
        ]),
        sweat: lf >= W('korban1', 'paling'),
      },
      {
        who: 'engineer', p: bara,
        ...seq(lf, [[0, 'idle', 'proud'], [W('korban1', 'padahal'), 'lookSide', 'neutral']]),
      },
    );
  } else if (shot === 'korban2') {
    // Z2 loket (pagi): MS travelling mengikuti Pak Bos berjalan
    // dari jalan ke loket (sampai pada "lebih"); CU Pak Bos saat
    // "lebih" — wajah bertukar ke bossRage (pola v4: tukar `who`)
    // + expr 'angry' + keringat (marah karena loket terkunci);
    // ECU arloji saat "tetap" (tetap pukul lima); MCU Bos + Bara
    // di loket saat "loket" (papan TUTUP di meja — Bara berjalan
    // dari (-20, 5,0) ke (-17, 6,2) dan TIBA pada "tetap", supaya
    // ECU arloji membidik arloji yang sudah berhenti, bukan udara
    // kosong (gates v1: Bara masih berjalan saat ECU = FGBLOCK +
    // ECU kosong).
    clock = 6.67;
    clockShow = '06:40';
    steam = 0.15;
    tutup = true;
    const bosRage = lf >= W('korban2', 'lebih');
    // Bos berjalan ke tepi peron selatan (z 7,5 — 0,4 m di selatan
    // bidang kamera ECU arloji, supaya kepalanya tidak meledak di
    // depan lensa saat ECU: gates v1, bossRage di z 7,0 = tepat di
    // bidang kamera, proyeksi pipinya memenuhi frame 100%).
    const bosP = walkP(-14.0, 11.0, -15.5, 7.5, 0, W('korban2', 'lebih'), lf);
    bara = walkP(-20.0, 5.0, -17.0, 6.2, 0, W('korban2', 'tetap'), lf);
    P.push(
      {
        who: bosRage ? 'bossRage' : 'boss', p: bosP,
        talk: lf >= W('korban2', 'lebih'),
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [W('korban2', 'lebih'), 'idle', 'angry'],
          [W('korban2', 'loket'), 'idle', 'worried'],
        ]),
        sweat: lf >= W('korban2', 'lebih'),
      },
      {
        who: 'engineer', p: bara,
        ...seq(lf, [[0, 'idle', 'proud'], [W('korban2', 'tetap'), 'lookSide', 'proud']]),
      },
    );
  } else if (shot === 'semua') {
    // Z1 peron (siang): WS 5 penumpang heran (busur dangkal,
    // tiap anggota beda wajah/kostum — Poin 27); MCU Bara saat
    // "hanya" (ia melirik ke arloji — ia tahu rahasianya); CU
    // arloji saat "arloji".
    clock = 11.33;
    clockShow = '11:20';
    steam = 0.2;
    bara = BARA_PERON;
    P.push(
      {
        who: 'engineer', p: bara, gaze: 'cam',
        talk: lf >= W('semua', 'heran,'),
        ...seq(lf, [[0, 'idle', 'proud'], [W('semua', 'hanya'), 'lookSide', 'confused']]),
      },
      {who: 'tycoon', p: [20.3, 0, 5.6], ...seq(lf, [[0, 'idle', 'worried'], [W('semua', 'tepat,'), 'idle', 'confused']])},
      {who: 'boss', p: [21.15, 0, 5.0], ...seq(lf, [[0, 'idle', 'worried']])},
      {who: 'conductor', p: [22.85, 0, 5.0], ...seq(lf, [[0, 'idle', 'worried'], [W('semua', 'tahu'), 'lookSide', 'confused']])},
      {who: 'pekerja2', p: [23.7, 0, 5.6], ...seq(lf, [[0, 'idle', 'neutral'], [W('semua', 'sebabnya.'), 'idle', 'worried']])},
    );
  } else if (shot === 'selidik') {
    // Z2 -> Z4 (sore golden): WS loket + booth + gudang (Kondektur
    // di jendela loket, Bara di dekatnya); WS OVER-SHOULDER Bara ->
    // Kondektur saat "mengintip" (pola Lilin F10 dibalik: subjek
    // Kondektur di jendela, pengamat Bara 1,5 m di baratnya +
    // 0,7 m ke selatan dari sumbu pandang, kamera az -90 fov 22 —
    // kusen jendela jadi foreground, Poin 22; v1.1: offset 0,4
    // membuat Bara terlalu di tengah (two-shot, bukan over-shoulder),
    // 0,7 menaruh kepalanya di tepi kanan frame); CU Kondektur saat
    // "melihat" (worried — BUKAN suspicious/determined yang mata
    // terpejam). Kondektur di [-14, 5,5] (gates v1: [−14, 5,2]
    // menaruh garis pandang WS tepat di tiang timur booth);
    // Bara di [-15,5, 6,2] (selisih z 0,7 dipertahankan supaya
    // over-shoulder tidak jadi FGBLOCK).
    clock = 17.75;
    clockShow = '17:45';
    steam = 0.1;
    bara = [-15.5, 0, 6.2];
    P.push(
      {
        who: 'conductor', p: [-14, 0, 5.5],
        talk: lf >= W('selidik', 'melihat'),
        ...seq(lf, [
          [0, 'idle', 'worried'],
          [W('selidik', 'melihat'), 'idle', 'surprised'],
        ]),
        gaze: lf >= W('selidik', 'melihat') ? 'cam' : undefined,
      },
      {
        who: 'engineer', p: bara,
        ...seq(lf, [[0, 'idle', 'neutral'], [W('selidik', 'mengintip'), 'lookSide', 'worried']]),
      },
    );
  } else if (shot === 'temu') {
    // Z3 depan lokomotif (SUBUH, workshop/MOOD 0,85): EWS
    // spektakel Bara kecil di depan lokomotif raksasa (Poin 23);
    // CU LOW-ANGLE Bara saat "Pak" (el -2 — sudut ekstrem video
    // ini, Poin 24; kunci CU dipindah dari "Ternyata" ke "Pak"
    // karena kunci di kata pertama beat membuat kunci EWS tidak
    // pernah tampil — gates v1: temu0 tidak pernah aktif);
    // ECU arloji saat "macet" — muka arloji berubah jadi varian
    // MACET / 10 THN tepat pada kata itu (diagram Poin 45);
    // MCU Bara saat "sejak" (lega — happy).
    // Bara di [-2, 5,2] (gates v1: [3, 6,4] menaruh kamera +z di
    // DALAM kotak lokomotif — kamera CU/MCU menembus boiler).
    clock = 4.5;
    clockShow = '04:30';
    steam = 0.3;
    bara = [-2.0, 0, 5.2];
    jammed = lf >= W('temu', 'macet');
    P.push(
      {
        who: 'engineer', p: bara,
        talk: lf >= W('temu', 'Ternyata'),
        ...seq(lf, [
          [0, 'idle', 'worried'],
          [W('temu', 'macet'), 'idle', 'surprised'],
          [W('temu', 'sejak'), 'idle', 'happy'],
        ]),
      },
    );
  } else if (shot === 'penjelasan') {
    // Z1 peron (pagi): MCU Bara menjelaskan "Yang membuat kereta
    // selalu tepat bukan arlojinya"; CU Kondektur saat "tapi";
    // WS kereta berangkat saat "berangkat" — Bara teleport ke
    // ujung barat peron (-1,0, 5,2), di samping lokomotif, tepat
    // pada cut (key track: 0), uap BESAR (steam 1,0); MCU Bara
    // saat "arloji" (bangga — ia berangkat mengikuti arloji itu).
    // (gates v1: teleport lama (6,0, 6,6) menaruh Bara TEPAT di
    // depan boiler — kamera WS/MCU menembus lokomotif dan wajah
    // Bara tertutup boiler dari kamera selatan.)
    clock = 6.67;
    clockShow = '06:40';
    steam = lf >= W('penjelasan', 'berangkat') ? 1.0 : 0.3;
    jammed = true;
    const diLoko = lf >= W('penjelasan', 'berangkat');
    bara = diLoko ? [-1, 0, 5.2] : BARA_PERON;
    P.push(
      {
        who: 'engineer', p: bara,
        talk: lf >= W('penjelasan', 'Yang'),
        ...seq(lf, [
          [0, 'idle', 'proud'],
          [W('penjelasan', 'berangkat'), 'walk', 'happy'],
          [W('penjelasan', 'arloji'), 'idle', 'proud'],
        ]),
      },
      {
        who: 'conductor', p: [20.5, 0, 5.2],
        talk: lf >= W('penjelasan', 'tapi'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('penjelasan', 'tapi'), 'idle', 'worried'], [W('penjelasan', 'berangkat'), 'idle', 'happy']]),
      },
      {who: 'tycoon', p: [19.5, 0, 5.6], ...seq(lf, [[0, 'idle', 'happy']])},
    );
  } else if (shot === 'end') {
    // Z1 -> Z3 (pagi cerah): MS Bara + Kondektur di peron saat
    // "Pagi depannya"; ECU arloji BARU (casing perak) saat
    // "mengganti" (arloji diganti — Poin 46, keadaan ke-5); FS
    // grup 5 orang saat "dan" (fov 56, crane 2 — papan "STASIUN"
    // UTUH di atas kepala); CU Bara tersenyum ke kamera saat
    // "lima" (penutup — kereta tetap berangkat pukul lima, tepat
    // sungguhan; jam stasiun 05:00).
    clock = 5;
    clockShow = '05:00';
    steam = 0.6;
    bara = BARA_PERON;
    isNew = lf >= W('end', 'mengganti');
    jammed = !isNew;
    P.push(
      {
        who: 'engineer', p: bara, gaze: 'cam',
        talk: lf >= W('end', 'lima'),
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('end', 'mengganti'), 'present', 'proud'],
          [W('end', 'dan'), 'idle', 'happy'],
        ]),
      },
      {who: 'conductor', p: [21.15, 0, 5.2], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'tycoon', p: [20.3, 0, 5.6], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'boss', p: [22.85, 0, 5.0], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'pekerja2', p: [23.7, 0, 5.6], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
    );
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: K.length,
    watch: {p: [bara[0] + 0.15, 0.7, bara[2] + 0.16], isNew, jammed},
    clockShow,
    steam,
    tutup,
  };
}
