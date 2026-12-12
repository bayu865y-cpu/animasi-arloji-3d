// Look — Arloji Masinis yang Tidak Pernah Telat
// Dunia: stasiun kereta kecil (KampungWorld, fasad "LOKET" +
// "STASIUN" merah bata + lokomotif uap + rel).
// Perubahan waktu (Poin 25 — perubahan warna total):
//   subuh (hook): TOD workshop + MOOD 0,85 (gelap, lampu stasiun
//      hangat + lampu lokomotif — arloji sudah pukul lima)
//   -> pagi (tokoh–korban2): TOD day + MOOD 0,30 (pagi terang)
//   -> siang (semua): TOD day + MOOD 0,30 (tetap terang)
//   -> sore golden (selidik): TOD golden + MOOD 0,50 (sore hangat)
//   -> subuh (temu): TOD workshop + MOOD 0,85 (gelap, Bara kecil
//      di depan lokomotif raksasa)
//   -> pagi cerah (penjelasan–end): TOD day + MOOD 0,30.
// Batas engine: tidak ada TOD malam penuh — subuh pakai workshop +
// MOOD 0,85 (pola Koran/Lilin). Langit biru SKY_V5 tetap tampil di
// wide (batas engine) — dipecah atap stasiun + tiang lampu + kabel.
import type {Tod} from '../../engine/look/look';
import {LAMPS as KIT_LAMPS} from '../../engine/kits/spbu/spbuData';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [6.45, 'day'],
  [31.25, 'golden'],
  [36.75, 'workshop'],
  [42.65, 'day'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 6.45) return 0.85; // subuh — arloji sudah pukul lima
  if (t < 31.25) return 0.3; // pagi–siang terang
  if (t < 36.75) return 0.5; // sore golden
  if (t < 42.65) return 0.85; // subuh — temu di depan lokomotif
  return 0.3; // pagi cerah
};

// 3 bohlam fasad loket (kit) + lampu peron + jam stasiun + lampu lokomotif + lampu loket.
export const LAMPS: [number, number, number][] = [
  ...KIT_LAMPS.slice(3),
  [12, 2.6, 6.5],
  [30, 2.6, 6.5],
  [26.8, 2.35, 5.5],
  [6.9, 1.0, 8.8],
  [-14, 2.3, 5.6],
];

export const SHAFTS: [number, number][] = [];
