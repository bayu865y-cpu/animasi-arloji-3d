// Set & hero props for "Arloji Masinis yang Tidak Pernah Telat" (11 Des 2026)
// 1 dunia: stasiun kereta kecil (KampungWorld, fasad "LOKET" +
// "STASIUN" merah bata + lokomotif uap + rel).
// NEW props (story-local, bergaya kit — primitif + warna datar):
//   WatchProp      — arloji saku emas hero: muka bundar krem Ø 0,28 m
//                    + angka 1–12 + jarum di angka 5 + rantai emas;
//                    muka MeshBasicMaterial (terbaca di TOD subuh
//                    gelap); varian `jammed` (pita merah "MACET" +
//                    "10 THN" di muka — diagram Poin 45) dan `isNew`
//                    (casing perak — arloji pengganti beat 9).
//   StationClockProp — jam stasiun di tiang peron: muka analog +
//                    angka digital BESAR ("04:12" / "06:40" / "05:00"
//                    — bukti twist, Poin 43); muka MeshBasicMaterial.
//   LocomotiveProp — lokomotif uap dari primitif (bukan kit
//                    streetcar: papan "BROADWAY" tram tidak cocok):
//                    ketel + cerobong + kabin teal + roda + pelindung
//                    depan merah + lampu depan menyala.
//   SteamProp      — uap lokomotif: bola putih MeshBasicMaterial
//                    transparan naik dari cerobong; intensitas dari
//                    stage.steam (kecil di hook, besar di penjelasan).
//   LoketBooth     — jendela loket: dinding belakang + meja + 2 tiang
//                    + balok atas + atap (TANPA dinding samping supaya
//                    over-shoulder dari barat tidak terhalang) + tumpukan
//                    tiket + papan "TUTUP" (hanya beat korban2).
//   JadwalBoard    — papan "JADWAL / KERETA 05:00 / TIKET DI LOKET".
//   GudangShed     — gudang rel + tumpukan rel (Z4).
//   PlatformPeron  — peron kayu (bidang datar, tekstur papan — Poin 26).
//   TrackBed       — kerikil + bantalan rel (tekstur kanvas) + 2 rel baja.
//   BenchPeron / LampPost / CoalPile / ShovelProp / DeskCloth /
//   CoalSacks      — bangku, lampu, batu bara + sekop, kain penutup
//                    meja kerja biru kit, karung penutup ban kit.
//   Bunting        — untai bendera segitiga + bohlam hangat di atas
//                    fasad (pola Pesulap HighBunting, v1.1: mengisi
//                    pita langit di wide, Poin 34).
// Reused: <KampungWorld>, kit <Bengkel> pointLight hangat + lampu
// bar, kit <Warung> pointLight + 11 bohlam fasad.
// Zona: Z1 peron (STASIUN + jam stasiun + bangku), Z2 loket tiket
// (booth + JADWAL), Z3 kabin/depan lokomotif (loko + uap + batu bara),
// Z4 gudang rel / jalan depan stasiun.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {KampungWorld} from '../../engine/kits/spbu/spbu';
import {drawWood} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const FONT = '"Archivo Black", Impact, sans-serif';
const INK = '#241726';

// ---- tekstur kanvas generik (cache per kunci) ----
const texCache = new Map<string, THREE.Texture>();
const mkTex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const hit = texCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  texCache.set(key, t);
  return t;
};

// ---- papan teks dunia (JADWAL / TUTUP / GUDANG / TIKET) ----
const boardTex = (key: string, lines: {t: string; size: number; col: string}[], bg: string, border: string) =>
  mkTex(key, 512, 320, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, 512, 320);
    g.strokeStyle = border; g.lineWidth = 10; g.strokeRect(8, 8, 496, 304);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const n = lines.length;
    lines.forEach((L, i) => {
      g.font = `900 ${L.size}px ${FONT}`;
      g.fillStyle = L.col;
      g.fillText(L.t, 256, 320 * ((i + 0.5) / n));
    });
  });

// ---- muka arloji: angka 1–12 + jarum di angka 5; varian jammed = pita "MACET" ----
const watchFaceTex = (jammed: boolean) =>
  mkTex('watch-' + (jammed ? 'jammed' : 'ok'), 256, 256, (g) => {
    g.fillStyle = '#f4ead6';
    g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 5;
    g.beginPath(); g.arc(128, 128, 122, 0, 7); g.stroke();
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let n = 1; n <= 12; n++) {
      const a = (n / 12) * Math.PI * 2;
      const x = 128 + Math.sin(a) * 92, y = 128 - Math.cos(a) * 92;
      g.font = `900 ${n === 5 ? 44 : 30}px ${FONT}`;
      g.fillStyle = n === 5 ? '#b2391f' : INK;
      g.fillText(String(n), x, y);
    }
    // jarum jam ke angka 5 (150° dari 12), jarum menit ke 12
    const hand = (ang: number, len: number, w: number) => {
      g.strokeStyle = INK; g.lineWidth = w; g.lineCap = 'round';
      g.beginPath(); g.moveTo(128, 128);
      g.lineTo(128 + Math.sin(ang) * len, 128 - Math.cos(ang) * len); g.stroke();
    };
    hand((5 / 12) * Math.PI * 2, 62, 10);
    hand(0, 92, 6);
    g.fillStyle = '#d8b040';
    g.beginPath(); g.arc(128, 128, 10, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3;
    g.beginPath(); g.arc(128, 128, 10, 0, 7); g.stroke();
    if (jammed) {
      g.fillStyle = '#b2391f'; g.fillRect(18, 168, 220, 44);
      g.fillStyle = '#fbf3e0'; g.font = `900 34px ${FONT}`;
      g.fillText('MACET', 128, 191);
      g.fillStyle = '#b2391f'; g.font = `900 22px ${FONT}`;
      g.fillText('10 THN', 128, 232);
    }
  });

// ---- muka jam stasiun: dial analog + angka digital BESAR (bukti, Poin 43) ----
const clockFaceTex = (time: string) =>
  mkTex('clock-' + time, 512, 512, (g) => {
    g.fillStyle = '#f4ead6'; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = INK; g.lineWidth = 8;
    g.beginPath(); g.arc(256, 210, 175, 0, 7); g.stroke();
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let n = 1; n <= 12; n++) {
      const a = (n / 12) * Math.PI * 2;
      g.font = `900 34px ${FONT}`;
      g.fillText(String(n), 256 + Math.sin(a) * 138, 210 - Math.cos(a) * 138);
    }
    const [hh, mm] = time.split(':').map(Number);
    const hand = (ang: number, len: number, w: number) => {
      g.strokeStyle = INK; g.lineWidth = w; g.lineCap = 'round';
      g.beginPath(); g.moveTo(256, 210);
      g.lineTo(256 + Math.sin(ang) * len, 210 - Math.cos(ang) * len); g.stroke();
    };
    hand((((hh % 12) + mm / 60) / 12) * Math.PI * 2, 92, 14);
    hand((mm / 60) * Math.PI * 2, 132, 9);
    g.fillStyle = '#d8b040';
    g.beginPath(); g.arc(256, 210, 14, 0, 7); g.fill();
    // angka digital besar di bawah dial
    g.fillStyle = '#b2391f'; g.font = `900 104px ${FONT}`;
    g.fillText(time, 256, 442);
  });

// ---- kerikil + bantalan rel (bidang sepanjang x; repeat 10x) ----
const ballastTex = () => {
  const t = mkTex('ballast', 1024, 96, (g) => {
    g.fillStyle = '#5a5148'; g.fillRect(0, 0, 1024, 96);
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(${140 + rnd() * 80 | 0},${125 + rnd() * 60 | 0},${105 + rnd() * 50 | 0},${0.25 + rnd() * 0.4})`;
      g.fillRect(rnd() * 1024, rnd() * 96, 3 + rnd() * 5, 2 + rnd() * 4);
    }
    // bantalan: garis tegak tiap ~64 px
    g.fillStyle = '#3a2c22';
    for (let x = 0; x < 1024; x += 64) g.fillRect(x, 6, 26, 84);
  });
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(10, 1);
  return t;
};

// ---- peron kayu (papan) ----
const platformTex = () => {
  const t = drawWood('#8a6a42', {planks: 6, seed: 5});
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(6, 1);
  return t;
};

// ---------- WatchProp (hero): arloji saku di dada Bara ----------
const WatchProp: React.FC<{p: V3; isNew: boolean; jammed: boolean}> = ({p, isNew, jammed}) => {
  const gold = isNew ? '#c8ccd4' : '#d8b040';
  const goldD = isNew ? '#9aa0ac' : '#a8842a';
  return (
    <group position={p} name="arloji_1000">
      {/* rantai ke saku rompi */}
      <mesh position={[0, 0.14, -0.05]} rotation={[0.45, 0, 0]} castShadow>
        <cylinderGeometry args={[0.008, 0.008, 0.18, 6]} />
        <meshStandardMaterial color={gold} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* cincin gantung */}
      <mesh position={[0, 0.155, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.028, 0.008, 8, 16]} />
        <meshStandardMaterial color={gold} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* casing */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.045, 28]} />
        <meshStandardMaterial color={gold} metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, -0.026]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.01, 28]} />
        <meshStandardMaterial color={goldD} metalness={0.7} roughness={0.4} />
      </mesh>
      {/* muka — MeshBasicMaterial supaya angka terbaca di subuh gelap */}
      <mesh position={[0, 0, 0.024]}>
        <circleGeometry args={[0.135, 28]} />
        <meshBasicMaterial map={watchFaceTex(jammed)} />
      </mesh>
    </group>
  );
};

// ---------- StationClockProp: jam stasiun di tiang peron ----------
const StationClockProp: React.FC<{time: string}> = ({time}) => (
  <group position={[26.8, 0, 5.5]} name="jam_stasiun_1000">
    <mesh position={[0, 0.9, 0]} castShadow>
      <cylinderGeometry args={[0.06, 0.08, 1.8, 10]} />
      <meshStandardMaterial color="#234a44" roughness={0.7} />
    </mesh>
    <mesh position={[0, 1.82, 0]} castShadow>
      <boxGeometry args={[0.3, 0.1, 0.3]} />
      <meshStandardMaterial color="#234a44" roughness={0.7} />
    </mesh>
    <mesh position={[0, 2.35, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.58, 0.58, 0.09, 28]} />
      <meshStandardMaterial color="#1e1a22" roughness={0.5} />
    </mesh>
    <mesh position={[0, 2.35, 0.052]}>
      <circleGeometry args={[0.55, 28]} />
      <meshBasicMaterial map={clockFaceTex(time)} />
    </mesh>
    <mesh position={[0, 2.98, 0]} castShadow>
      <coneGeometry args={[0.2, 0.18, 4]} />
      <meshStandardMaterial color="#b2391f" roughness={0.6} />
    </mesh>
  </group>
);

// ---------- LocomotiveProp: lokomotif uap dari primitif ----------
const LocomotiveProp: React.FC = () => (
  <group position={[4, 0, 8.8]} name="lokomotif_1000">
    {/* rangka */}
    <mesh position={[0.25, 0.55, 0]} castShadow>
      <boxGeometry args={[5.6, 0.25, 1.9]} />
      <meshStandardMaterial color="#26222a" roughness={0.7} />
    </mesh>
    {/* ketel */}
    <mesh position={[0.6, 1.35, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.62, 0.62, 3.4, 20]} />
      <meshStandardMaterial color="#234a44" metalness={0.3} roughness={0.5} />
    </mesh>
    {/* pita kuningan ketel */}
    {[-0.4, 0.8, 2.0].map((x) => (
      <mesh key={x} position={[x, 1.35, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.64, 0.64, 0.07, 20]} />
        <meshStandardMaterial color="#d8b040" metalness={0.8} roughness={0.3} />
      </mesh>
    ))}
    {/* kotak asap depan */}
    <mesh position={[2.4, 1.35, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.64, 0.64, 0.5, 20]} />
      <meshStandardMaterial color="#1e1a22" roughness={0.6} />
    </mesh>
    {/* cerobong */}
    <mesh position={[2.35, 2.35, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.18, 0.85, 12]} />
      <meshStandardMaterial color="#1e1a22" roughness={0.6} />
    </mesh>
    <mesh position={[2.35, 2.8, 0]}>
      <cylinderGeometry args={[0.23, 0.17, 0.14, 12]} />
      <meshStandardMaterial color="#1e1a22" roughness={0.6} />
    </mesh>
    {/* kubah uap */}
    <mesh position={[0.9, 1.95, 0]} scale={[1, 0.7, 1]} castShadow>
      <sphereGeometry args={[0.3, 14, 10]} />
      <meshStandardMaterial color="#d8b040" metalness={0.8} roughness={0.3} />
    </mesh>
    {/* kabin masinis */}
    <mesh position={[-1.9, 1.5, 0]} castShadow>
      <boxGeometry args={[1.7, 1.9, 2.1]} />
      <meshStandardMaterial color="#2f8a86" roughness={0.6} />
    </mesh>
    <mesh position={[-1.9, 2.5, 0]} castShadow>
      <boxGeometry args={[1.9, 0.12, 2.3]} />
      <meshStandardMaterial color="#b2391f" roughness={0.6} />
    </mesh>
    {/* jendela kabin */}
    {[-1.06, 1.06].map((z) => (
      <mesh key={z} position={[-1.9, 1.85, z]}>
        <planeGeometry args={[0.9, 0.7]} />
        <meshBasicMaterial color="#2c3449" />
      </mesh>
    ))}
    {/* pelat nomor "5" di kabin */}
    <mesh position={[-1.9, 1.15, 1.06]}>
      <planeGeometry args={[0.4, 0.4]} />
      <meshBasicMaterial map={mkTex('plate5', 128, 128, (g) => {
        g.fillStyle = '#d8b040'; g.fillRect(0, 0, 128, 128);
        g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(4, 4, 120, 120);
        g.fillStyle = INK; g.font = `900 84px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('5', 64, 68);
      })} />
    </mesh>
    {/* roda */}
    {[-1.9, 0.2, 2.0].map((x) => [-0.95, 0.95].map((z) => (
      <group key={x + '_' + z} position={[x, 0.42, z]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.12, 18]} />
          <meshStandardMaterial color="#26222a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <cylinderGeometry args={[0.1, 0.1, 0.04, 10]} />
          <meshStandardMaterial color="#d8b040" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    )))}
    {/* pelindung depan */}
    <mesh position={[3.0, 0.35, 0]} rotation={[0, 0, -0.5]} castShadow>
      <boxGeometry args={[0.5, 0.7, 1.8]} />
      <meshStandardMaterial color="#b2391f" roughness={0.6} />
    </mesh>
    {/* lampu depan */}
    <mesh position={[2.85, 1.9, 0]}>
      <sphereGeometry args={[0.09, 10, 8]} />
      <meshBasicMaterial color="#ffd9a0" />
    </mesh>
  </group>
);

// ---------- SteamProp: uap dari cerobong ----------
const SteamProp: React.FC<{amt: number; f: number}> = ({amt, f}) => {
  if (amt <= 0.01) return null;
  const puffs = [0, 1, 2, 3, 4];
  return (
    <group name="uap_1000">
      {puffs.map((i) => {
        const cyc = ((f * 0.012 + i * 0.24) % 1);
        const y = 2.95 + cyc * 1.3;
        const s = (0.14 + cyc * 0.3) * (0.7 + amt * 0.6);
        const op = (1 - cyc) * 0.75 * amt;
        return (
          <mesh key={i} position={[6.35 + Math.sin(f * 0.05 + i * 2.1) * 0.12, y, 8.8 + Math.cos(f * 0.04 + i) * 0.1]}>
            <sphereGeometry args={[s, 10, 8]} />
            <meshBasicMaterial color="#f4f6f8" transparent opacity={op} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

// ---------- LoketBooth: jendela loket (tanpa dinding samping) ----------
const LoketBooth: React.FC<{tutup: boolean}> = ({tutup}) => (
  <group position={[-14, 0, 5.2]} name="loket_1000">
    {/* dinding belakang */}
    <mesh position={[0, 1.2, -0.6]} castShadow>
      <boxGeometry args={[2.4, 2.4, 0.12]} />
      <meshStandardMaterial color="#8a6a42" roughness={0.8} />
    </mesh>
    {/* meja — v1.3: visual diturunkan menyamai solid 0,85 (top 0,84);
        meja 1,06 menutupi mulut/hidung/kumis Kondektur di CU F21 */}
    <mesh position={[0, 0.39, 0.8]} castShadow>
      <boxGeometry args={[2.0, 0.78, 0.5]} />
      <meshStandardMaterial color="#6b5240" roughness={0.8} />
    </mesh>
    <mesh position={[0, 0.81, 0.8]}>
      <boxGeometry args={[2.1, 0.06, 0.6]} />
      <meshStandardMaterial color="#4a3a2c" roughness={0.7} />
    </mesh>
    {/* tiang depan + balok atas (bingkai jendela) */}
    {[-1.1, 1.1].map((x) => (
      <mesh key={x} position={[x, 1.2, 1.2]} castShadow>
        <boxGeometry args={[0.14, 2.4, 0.14]} />
        <meshStandardMaterial color="#4a3a2c" roughness={0.8} />
      </mesh>
    ))}
    <mesh position={[0, 2.3, 1.2]} castShadow>
      <boxGeometry args={[2.4, 0.25, 0.14]} />
      <meshStandardMaterial color="#4a3a2c" roughness={0.8} />
    </mesh>
    {/* atap */}
    <mesh position={[0, 2.5, 0.3]} castShadow>
      <boxGeometry args={[2.8, 0.12, 2.2]} />
      <meshStandardMaterial color="#2e3c62" roughness={0.7} />
    </mesh>
    {/* label TIKET di muka meja */}
    <mesh position={[0, 0.48, 1.06]}>
      <planeGeometry args={[0.7, 0.25]} />
      <meshBasicMaterial map={boardTex('tiket', [{t: 'TIKET', size: 90, col: '#fbf3e0'}], '#2e3c62', '#fbf3e0')} />
    </mesh>
    {/* tumpukan tiket di atas meja */}
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[-0.55, 0.86 + i * 0.022, 0.8]} rotation={[0, 0.15 * i, 0]} castShadow>
        <boxGeometry args={[0.28, 0.02, 0.18]} />
        <meshStandardMaterial color="#fbf3e0" roughness={0.6} />
      </mesh>
    ))}
    <mesh position={[-0.55, 0.91, 0.8]} rotation={[0, 0.3, 0]}>
      <boxGeometry args={[0.28, 0.012, 0.04]} />
      <meshStandardMaterial color="#b2391f" roughness={0.6} />
    </mesh>
    {/* lampu loket */}
    <mesh position={[0, 2.35, 0.9]}>
      <sphereGeometry args={[0.07, 10, 8]} />
      <meshBasicMaterial color="#ffd9a0" />
    </mesh>
    {/* papan TUTUP — hanya saat loket terkunci (beat korban2) */}
    {tutup && (
      <mesh position={[0.45, 1.3, 0.95]} rotation={[-0.2, 0, 0]}>
        <planeGeometry args={[0.9, 0.5]} />
        <meshBasicMaterial map={boardTex('tutup', [{t: 'TUTUP', size: 110, col: '#fbf3e0'}], '#b2391f', '#fbf3e0')} />
      </mesh>
    )}
  </group>
);

// ---------- JadwalBoard: papan JADWAL ----------
const JadwalBoard: React.FC = () => (
  <group position={[-20.5, 0, 4.0]} name="jadwal_1000">
    {[-0.7, 0.7].map((x) => (
      <mesh key={x} position={[x, 0.5, 0]} castShadow>
        <boxGeometry args={[0.1, 1.0, 0.1]} />
        <meshStandardMaterial color="#4a3a2c" roughness={0.8} />
      </mesh>
    ))}
    <mesh position={[0, 1.15, 0]} castShadow>
      <boxGeometry args={[1.8, 1.25, 0.08]} />
      <meshStandardMaterial color="#2e3c62" roughness={0.7} />
    </mesh>
    <mesh position={[0, 1.15, 0.045]}>
      <planeGeometry args={[1.7, 1.15]} />
      <meshBasicMaterial map={boardTex('jadwal', [
        {t: 'JADWAL', size: 64, col: '#241726'},
        {t: 'KERETA 05:00', size: 72, col: '#b2391f'},
        {t: 'TIKET DI LOKET', size: 40, col: '#241726'},
      ], '#f4ead6', '#b2391f')} />
    </mesh>
  </group>
);

// ---------- GudangShed (Z4) + tumpukan rel ----------
const GudangShed: React.FC = () => (
  <group position={[-8, 0, 4.5]} name="gudang_1000">
    <mesh position={[0, 1.2, 0]} castShadow>
      <boxGeometry args={[3.2, 2.4, 2.6]} />
      <meshStandardMaterial color="#e8c07a" roughness={0.8} />
    </mesh>
    <mesh position={[0, 2.48, 0]} castShadow>
      <boxGeometry args={[3.5, 0.15, 2.9]} />
      <meshStandardMaterial color="#6b5a48" roughness={0.8} />
    </mesh>
    <mesh position={[0, 0.9, 1.31]}>
      <planeGeometry args={[1.0, 1.8]} />
      <meshStandardMaterial color="#4a3a2c" roughness={0.8} />
    </mesh>
    <mesh position={[0, 2.1, 1.32]}>
      <planeGeometry args={[1.4, 0.35]} />
      <meshBasicMaterial map={boardTex('gudang', [{t: 'GUDANG', size: 90, col: '#241726'}], '#e8c33a', '#241726')} />
    </mesh>
  </group>
);
const RailStack: React.FC = () => (
  <group position={[-5.5, 0, 4.0]} name="tumpukan_rel_1000">
    {[[0, 0.07, -0.09], [0, 0.07, 0.09], [0, 0.21, 0]].map(([x, y, z], i) => (
      <mesh key={i} position={[x, y, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 2.6, 10]} />
        <meshStandardMaterial color="#8a8a92" metalness={0.7} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

// ---------- Bangku peron / tiang lampu / batu bara + sekop ----------
const BenchPeron: React.FC<{p: V3}> = ({p}) => (
  <group position={p} name="bangku_1000">
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[0, 0.45, -0.14 + i * 0.14]} castShadow>
        <boxGeometry args={[1.4, 0.05, 0.12]} />
        <meshStandardMaterial color="#8a6a42" roughness={0.8} />
      </mesh>
    ))}
    {[0, 1].map((i) => (
      <mesh key={'b' + i} position={[0, 0.72 + i * 0.16, -0.2]} castShadow>
        <boxGeometry args={[1.4, 0.14, 0.05]} />
        <meshStandardMaterial color="#8a6a42" roughness={0.8} />
      </mesh>
    ))}
    {[-0.6, 0.6].map((x) => (
      <mesh key={x} position={[x, 0.22, 0]} castShadow>
        <boxGeometry args={[0.08, 0.44, 0.4]} />
        <meshStandardMaterial color="#4a3a2c" roughness={0.8} />
      </mesh>
    ))}
  </group>
);
const LampPost: React.FC<{p: V3}> = ({p}) => (
  <group position={p} name="lampu_1000">
    <mesh position={[0, 1.3, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.07, 2.6, 8]} />
      <meshStandardMaterial color="#1e1a22" roughness={0.6} />
    </mesh>
    <mesh position={[0, 2.62, 0]}>
      <sphereGeometry args={[0.11, 10, 8]} />
      <meshBasicMaterial color="#ffd9a0" />
    </mesh>
    <mesh position={[0, 2.78, 0]}>
      <coneGeometry args={[0.14, 0.12, 8]} />
      <meshStandardMaterial color="#1e1a22" roughness={0.6} />
    </mesh>
  </group>
);
const CoalPile: React.FC = () => (
  <group position={[-0.5, 0, 7.8]} name="batubara_1000">
    {[[0, 0.18, 0, 0.35], [0.3, 0.14, 0.15, 0.26], [-0.3, 0.14, 0.12, 0.24], [0.05, 0.42, 0.02, 0.22]].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]} scale={[1, 0.55, 1]} castShadow>
        <sphereGeometry args={[r, 12, 8]} />
        <meshStandardMaterial color="#1e1a22" roughness={1} />
      </mesh>
    ))}
  </group>
);
const ShovelProp: React.FC = () => (
  <group position={[0.15, 0, 7.3]} rotation={[0, 0, 0.35]} name="sekop_1000">
    <mesh position={[0, 0.55, 0]} castShadow>
      <cylinderGeometry args={[0.025, 0.025, 1.1, 8]} />
      <meshStandardMaterial color="#8a6a42" roughness={0.8} />
    </mesh>
    <mesh position={[0, 0.05, 0]} castShadow>
      <boxGeometry args={[0.22, 0.3, 0.03]} />
      <meshStandardMaterial color="#8a8a92" metalness={0.7} roughness={0.4} />
    </mesh>
  </group>
);

// ---------- penutup prop kit: kain meja tunggu + karung batu bara ----------
const DeskCloth: React.FC = () => (
  <group position={[21.7, 0, 2.9]} name="meja_tunggu_1000">
    <mesh position={[0, 0.54, 0]} castShadow>
      <boxGeometry args={[5.6, 1.08, 0.8]} />
      <meshStandardMaterial color="#2f8a86" roughness={0.8} />
    </mesh>
    <mesh position={[0, 1.1, 0]}>
      <boxGeometry args={[5.7, 0.06, 0.9]} />
      <meshStandardMaterial color="#d8b040" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.7, 0.42]}>
      <planeGeometry args={[1.2, 0.3]} />
      <meshBasicMaterial map={boardTex('tiket2', [{t: 'TIKET', size: 90, col: '#fbf3e0'}], '#2e3c62', '#fbf3e0')} />
    </mesh>
  </group>
);
const CoalSacks: React.FC = () => (
  <group position={[26.6, 0, 2.8]} name="karung_1000">
    {[[-0.2, 0.25, -0.2, 0.35], [0.3, 0.25, 0.1, 0.35], [0, 0.6, -0.05, 0.32]].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]} scale={[1, 0.7, 1]} castShadow>
        <sphereGeometry args={[r, 12, 8]} />
        <meshStandardMaterial color="#3a3230" roughness={1} />
      </mesh>
    ))}
  </group>
);

// ---------- peron + rel (bidang datar di lantai) ----------
const Platforms: React.FC = () => (
  <group name="peron_1000">
    <mesh position={[20, 0.012, 5.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 3.4]} />
      <meshStandardMaterial map={platformTex()} roughness={0.9} />
    </mesh>
    <mesh position={[-23, 0.012, 5.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[14, 3.4]} />
      <meshStandardMaterial map={platformTex()} roughness={0.9} />
    </mesh>
  </group>
);
const TrackBed: React.FC = () => (
  <group name="rel_1000">
    <mesh position={[2, 0.008, 8.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[64, 2.4]} />
      <meshStandardMaterial map={ballastTex()} roughness={1} />
    </mesh>
    {[7.85, 9.75].map((z) => (
      <mesh key={z} position={[2, 0.035, z]} castShadow>
        <boxGeometry args={[64, 0.05, 0.09]} />
        <meshStandardMaterial color="#8a8a92" metalness={0.7} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

// ---------- Bunting (pita langit, pola Pesulap HighBunting) ----------
// v1.1 (11 Des 2026): pita langit di semua wide yang memandang ke
// selatan (F1/F4/F16/F22/F28/F32) adalah langit kosong 30-45% —
// GAGAL Poin 34 keras. Untai bendera segitiga + bohlam hangat di
// y 3,5-4,4 (DI ATAS papan STASIUN y 3,0 dan jam stasiun y 2,9 —
// tidak menutupi papan/jam; DI ATAS semua wajah y 1,1 — tidak
// menutupi muka di CU/MCU) mengisi pita langit. Bukan solid
// (tidak memicu OCCL/CAMIN). Bendera MeshBasicMaterial: terbaca
// di subuh gelap maupun siang.
const BuntingStrand: React.FC<{pts: [number, number, number][]; name: string}> = ({pts, name}) => {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const wire = new THREE.TubeGeometry(curve, 20, 0.012, 6, false);
  const flagCols = ['#2f8a86', '#d8b040', '#b2391f', '#2e3c62'];
  const bulbCols = ['#ffd97a', '#ffb36a', '#ffe9b0'];
  return (
    <group name={name}>
      <mesh geometry={wire} material={new THREE.MeshStandardMaterial({color: '#1b1c24', roughness: 0.7})} />
      {Array.from({length: 9}, (_, i) => {
        const q = curve.getPoint(0.06 + (i / 8) * 0.88);
        return (
          <mesh key={'f' + i} position={[q.x, q.y - 0.22, q.z]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.13, 0.32, 3]} />
            <meshBasicMaterial color={flagCols[i % 4]} />
          </mesh>
        );
      })}
      {Array.from({length: 8}, (_, i) => {
        const q = curve.getPoint(0.1 + (i / 7) * 0.8);
        return (
          <mesh key={'b' + i} position={[q.x, q.y - 0.1, q.z]}>
            <sphereGeometry args={[0.06, 10, 8]} />
            <meshBasicMaterial color={bulbCols[i % 3]} />
          </mesh>
        );
      })}
    </group>
  );
};
const Bunting: React.FC = () => (
  <>
    <BuntingStrand name="bunting_stasiun_atas_1000" pts={[[10, 4.3, 8.0], [15, 3.95, 8.0], [20, 3.8, 8.0], [25, 3.95, 8.0], [30, 4.3, 8.0]]} />
    <BuntingStrand name="bunting_stasiun_bawah_1000" pts={[[12, 3.7, 7.0], [16, 3.45, 7.0], [20, 3.35, 7.0], [24, 3.45, 7.0], [28, 3.7, 7.0]]} />
    <BuntingStrand name="bunting_loket_1000" pts={[[-18, 3.5, 6.5], [-16, 3.3, 6.5], [-14, 3.25, 6.5], [-12, 3.3, 6.5], [-10, 3.5, 6.5]]} />
  </>
);

// ---------- Backdrop bukit + deret pohon (v1.3, Poin 34 struktural) ----------
// Wide yang memandang ke utara (F1/F4/F16/F19/F22/F28) gagal karena
// horizon kosong: langit terlihat 30-42% dibatasi tepi jauh bidang
// tanah, bukan horizon geometris — menaikkan el / EWS->WS terbukti
// tidak cukup (PENILAIAN-v1.1 §6a). Perbaikan struktural: sembunyikan
// horizon di balik bukit + deret pohon tinggi di utara (z -6,5..-22,
// puncak y 7-10,5) dan barat (x -26), pola F32 yang lolos karena
// grup + bangunan mengisi frame. Bukan solid (di belakang semua
// bangunan z 0-5,5; tidak ada subjek/kamera di sana).
const Hill: React.FC<{p: V3; s: V3; col: string}> = ({p, s, col}) => (
  <mesh position={p} scale={s}>
    <sphereGeometry args={[1, 20, 14]} />
    <meshStandardMaterial color={col} roughness={1} />
  </mesh>
);
const BackTree: React.FC<{x: number; z: number; h: number; col: string}> = ({x, z, h, col}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, h * 0.32, 0]} castShadow>
      <cylinderGeometry args={[0.16, 0.24, h * 0.64, 8]} />
      <meshStandardMaterial color="#5a4230" roughness={0.9} />
    </mesh>
    <mesh position={[0, h * 0.78, 0]} scale={[1, 0.82, 1]} castShadow>
      <sphereGeometry args={[h * 0.3, 14, 10]} />
      <meshStandardMaterial color={col} roughness={0.95} />
    </mesh>
    <mesh position={[h * 0.2, h * 0.62, 0.3]} scale={[1, 0.8, 1]}>
      <sphereGeometry args={[h * 0.21, 12, 9]} />
      <meshStandardMaterial color={col} roughness={0.95} />
    </mesh>
    <mesh position={[-h * 0.2, h * 0.66, -0.25]} scale={[1, 0.8, 1]}>
      <sphereGeometry args={[h * 0.19, 12, 9]} />
      <meshStandardMaterial color={col} roughness={0.95} />
    </mesh>
  </group>
);
const Backdrop: React.FC = () => {
  const cols = ['#3f7a4e', '#4f9a45', '#356b42', '#2e5d4f'];
  const trees: [number, number, number][] = [];
  for (let i = 0; i < 19; i++) {
    const x = -34 + i * 4.4 + (i % 3) * 0.9;
    const z = -7.2 - (i % 4) * 1.1;
    const h = 7.4 + ((i * 37) % 5) * 0.55;
    trees.push([x, z, h]);
  }
  return (
    <group name="backdrop_1000">
      {/* bukit jauh — puncak y ~9-10,5 menutup horizon */}
      <Hill p={[-30, -1.5, -21]} s={[24, 11, 9]} col="#2a5548" />
      <Hill p={[0, -2, -23]} s={[28, 12, 10]} col="#2e5d4f" />
      <Hill p={[32, -1.5, -21]} s={[24, 10.5, 9]} col="#35685a" />
      <Hill p={[-44, -2, -8]} s={[16, 10, 14]} col="#2a5548" />
      {/* deret pohon tinggi di belakang stasiun */}
      {trees.map(([x, z, h], i) => (
        <BackTree key={i} x={x} z={z} h={h} col={cols[i % 4]} />
      ))}
      {/* pohon barat — latar shot memandang barat laut (F19) */}
      <BackTree x={-26} z={-3} h={8.6} col="#356b42" />
      <BackTree x={-27.5} z={2.5} h={9.4} col="#3f7a4e" />
      <BackTree x={-26} z={8} h={8.2} col="#2e5d4f" />
      <BackTree x={42} z={-2} h={8.8} col="#3f7a4e" />
      <BackTree x={43.5} z={4} h={8.0} col="#356b42" />
    </group>
  );
};

export const SetBefore: React.FC<P> = ({f, st}) => (
  <>
    <KampungWorld warung="LOKET" bengkel="STASIUN" bengkelBg="#b2391f" />
    <Backdrop />
    {/* Z1 peron */}
    <Platforms />
    <StationClockProp time={st.clockShow} />
    <Bunting />
    <BenchPeron p={[17.2, 0, 4.3]} /> {/* bangku 1 di sisi utara peron (gates v1: jalur jalan Tuan) */}
    <BenchPeron p={[26.2, 0, 7.1]} />
    <LampPost p={[12, 0, 6.5]} />
    <LampPost p={[30, 0, 6.5]} />
    <DeskCloth />
    <CoalSacks />
    {/* Z2 loket tiket */}
    <LoketBooth tutup={st.tutup} />
    <JadwalBoard />
    {/* Z3 kabin / depan lokomotif */}
    <TrackBed />
    <LocomotiveProp />
    <SteamProp amt={st.steam} f={f} />
    <CoalPile />
    <ShovelProp />
    {/* Z4 gudang rel */}
    <GudangShed />
    <RailStack />
    {/* arloji hero — mengikuti dada Bara */}
    <WatchProp p={st.watch.p} isNew={st.watch.isNew} jammed={st.watch.jammed} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
