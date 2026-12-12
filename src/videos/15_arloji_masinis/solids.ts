// Solids — Arloji Masinis yang Tidak Pernah Telat
// KEEP kit: 'bldg warung' (fasad LOKET), 'bldg bengkel'
// (STASIUN — dinding belakang + dinding samping + atap),
// 'counter' (meja kerja biru = meja tunggu, ditutup kain teal),
// 'tyres' (ban = di dalam tumpukan batu bara).
// MINE: hanya solid yang TIDAK diduduki orang (check_logic: PS =
// footprint 2D, tanpa cek y).
// JANGAN didaftarkan: peron kayu + rel + kerikil (bidang datar di
// lantai, dilewati orang), jam stasiun (muka di atas kepala,
// tiang di luar jalur jalan), papan STASIUN/JADWAL (menempel
// fasad / di atas kepala), uap (di udara), arloji (di dada Bara),
// papan TUTUP (di atas meja loket), karung batu bara (di dalam
// solid tumpukan), sekop (bersandar), backdrop bukit + deret pohon
// v1.3 (z <= -6,5 / x <= -26 — di belakang semua bangunan, tidak
// ada subjek/kamera di sana).
import {spbuSolids} from '../../engine/kits/spbu/spbuData';

const KEEP = ['bldg warung', 'bldg bengkel', 'counter', 'tyres'];

const MINE: [number, number, number, number, number, number, string][] = [
  // loket booth: dinding belakang (x -15,2..-12,8, z 4,54..4,66)
  [-15.2, -12.8, 0, 2.4, 4.54, 4.66, 'loket back wall'],
  // loket booth: meja (x -15..-13, z 5,75..6,25) — tinggi solid
  // 0,85; v1.3 meja VISUAL diturunkan menyamai solid (top 0,84):
  // meja visual 1,06 menutupi mulut/hidung/kumis Kondektur di CU
  // F21 (still v11) — bukan waive, visual = solid sekarang.
  [-15.0, -13.0, 0, 0.85, 5.75, 6.25, 'loket counter'],
  // loket booth: tiang depan barat + timur
  [-15.18, -15.02, 0, 2.4, 6.32, 6.48, 'loket post W'],
  [-12.98, -12.82, 0, 2.4, 6.32, 6.48, 'loket post E'],
  // papan JADWAL (x -21,4..-19,6, z 3,9..4,1)
  [-21.4, -19.6, 0, 1.3, 3.9, 4.1, 'papan JADWAL'],
  // tiang jam stasiun (x 26,7..26,9, z 5,4..5,6)
  [26.7, 26.9, 0, 1.8, 5.4, 5.6, 'tiang jam stasiun'],
  // bangku peron 1 (x 16,5..17,9, z 4,0..4,6) + 2 (x 25,5..26,9, z 6,8..7,4)
  // — bangku 1 DIPINDAH dari z 6,8..7,4 ke z 4,0..4,6 (gates v1:
  // jalur jalan Pak Tuan (8,11)->(20,5,6) memotong sudut bangku
  // di f408-411; sisi utara peron bebas dari semua jalur jalan).
  [16.5, 17.9, 0, 0.9, 4.0, 4.6, 'bangku peron 1'],
  [25.5, 26.9, 0, 0.9, 6.8, 7.4, 'bangku peron 2'],
  // LOKOMOTIF BUKAN SOLID (dihapus dari MINE, gates v1): loko adalah
  // PROP seperti cart — pola engine: prop/cart TIDAK masuk SET solids
  // (checker OCCL prop selalu gagal karena pusat rect prop berada di
  // dalam solidnya sendiri: "prop:loco behind lokomotif"). Kotak
  // keep-out yang harus dihormati staging/kamera: x 0,9..7,3,
  // y 0..2,9, z 7,5..10,1. Tidak ada orang/kamera yang boleh masuk
  // kotak itu — dibuktikan still, bukan gates.
  // tumpukan batu bara (x -1,1..0,1, z 7,4..8,2)
  [-1.1, 0.1, 0, 0.7, 7.4, 8.2, 'tumpukan batu bara'],
  // gudang rel (x -9,6..-6,4, z 3,2..5,8)
  [-9.6, -6.4, 0, 2.6, 3.2, 5.8, 'gudang rel'],
  // tumpukan rel di samping gudang (x -6,2..-4,8, z 3,6..4,4)
  [-6.2, -4.8, 0, 0.5, 3.6, 4.4, 'tumpukan rel'],
  // tiang lampu peron 1 (x 11,9..12,1, z 6,4..6,6) + 2 (x 29,9..30,1, z 6,4..6,6)
  [11.9, 12.1, 0, 2.6, 6.4, 6.6, 'tiang lampu 1'],
  [29.9, 30.1, 0, 2.6, 6.4, 6.6, 'tiang lampu 2'],
];

export const SOLIDS = [...spbuSolids().filter((b) => KEEP.includes(b[6])), ...MINE];
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
