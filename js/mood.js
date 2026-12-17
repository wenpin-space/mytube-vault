// Kenop suasana (v49): susun antrean dari koleksi sendiri menurut suasana — tanpa server, tanpa "AI".
// Tiap tag dipetakan ke salah satu dari 5 posisi kenop (Tenang … Gas): otomatis dari kata di nama tag,
// atau diatur sendiri. Skor lagu = kecocokan suasana + skor "Mix untukmu" (favorit, sering diputar,
// lama tidak diputar, sedikit acak harian). Semua fungsi di sini murni supaya mudah diuji.

import { recommend } from './recommend.js';

export const MOODS = ['Tenang', 'Santai', 'Biasa', 'Naik', 'Gas'];
export const MOOD_HINTS = [
  'Lagu pelan untuk malam dan istirahat. Yang sering kamu lewati diturunkan.',
  'Yang lembut dan akrab, diselipi lagu yang sudah lama tidak diputar.',
  'Campuran seimbang dari seluruh koleksi, mirip Mix untukmu.',
  'Tempo naik: lagu yang bikin semangat dan sering kamu ulang.',
  'Paling bertenaga. Lagu pelan tidak ikut sama sekali.',
];

// kata kunci nama tag → posisi kenop (0 = Tenang … 4 = Gas); posisi 2 (Biasa) tidak punya kata kunci
const WORDS = [
  ['tenang', 'tidur', 'sleep', 'calm', 'lofi', 'lo-fi', 'ambient', 'galau', 'sedih', 'sad', 'mellow', 'piano', 'slow', 'healing', 'malam', 'night', 'ballad'],
  ['santai', 'chill', 'relax', 'jazz', 'akustik', 'acoustic', 'indie', 'pagi', 'kopi', 'coffee', 'soft', 'folk', 'rnb', 'r&b', 'kerja', 'fokus', 'focus', 'study', 'belajar'],
  [],
  ['semangat', 'upbeat', 'happy', 'senang', 'dance', 'road', 'trip', 'nyetir', 'drive', 'pop', 'kpop', 'k-pop', 'funk', 'disco', 'bahagia'],
  ['gym', 'hype', 'workout', 'olahraga', 'lari', 'run', 'party', 'edm', 'rock', 'metal', 'keras', 'rap', 'hiphop', 'hip-hop', 'trap', 'banger'],
];

const key = (t) => String(t).toLocaleLowerCase('id').trim();

/** Posisi kenop untuk satu tag: pengaturan pengguna dulu, lalu kata kunci; null = tidak diketahui. */
export function moodOfTag(tag, map = {}) {
  const k = key(tag);
  if (Object.prototype.hasOwnProperty.call(map, k)) {
    const m = map[k];
    return Number.isInteger(m) && m >= 0 && m <= 4 ? m : null;
  }
  for (let i = 0; i < WORDS.length; i++) {
    if (WORDS[i].some((w) => k === w || k.split(/[\s_\-/]+/).includes(w))) return i;
  }
  return null;
}

/** Suasana satu lagu = rata-rata posisi tag-tagnya yang dikenal; null bila tak satu pun dikenal. */
export function songMood(video, map = {}) {
  const ms = (video.tags || []).map((t) => moodOfTag(t, map)).filter((m) => m != null);
  if (!ms.length) return null;
  return ms.reduce((a, b) => a + b, 0) / ms.length;
}

/** Seberapa cocok lagu (0–1) untuk posisi kenop `level`. */
export function moodFit(mood, level) {
  if (mood == null) return level === 2 ? 0.8 : level === 1 || level === 3 ? 0.4 : 0.15;
  return Math.max(0, 1 - Math.abs(mood - level) / 2);
}

/**
 * Antrean untuk posisi kenop `level` (0–4). Hasil: [{ video, reason }] terurut, maks. `limit`.
 * Lagu yang sama sekali tidak cocok (fit 0) hanya dipakai bila lagu yang cocok kurang dari 5.
 */
export function buildMoodQueue(videos, level, { map = {}, now = Date.now(), limit = 25 } = {}) {
  const lvl = Math.max(0, Math.min(4, Math.round(level)));
  const base = recommend(videos, { now, limit: videos.length || 1 });
  const max = Math.max(1, ...base.map((r) => r.score));
  const min = Math.min(0, ...base.map((r) => r.score));
  const scored = base.map(({ video, score }) => {
    const mood = songMood(video, map);
    const fit = moodFit(mood, lvl);
    const last = video.lastPlayedAt ? Date.parse(video.lastPlayedAt) : 0;
    const stale = last && (now - last) / 86400000 > 60;
    const reason = mood != null && fit >= 0.75 ? 'tag'
      : video.favorite ? 'favorit'
        : stale ? 'lama'
          : (video.playCount || 0) >= 3 ? 'sering' : 'koleksi';
    return { video, fit, reason, s: fit * 2 + (score - min) / (max - min || 1) };
  });
  const good = scored.filter((x) => x.fit > 0);
  const pool = good.length >= 5 ? good : scored;
  return pool.sort((a, b) => b.s - a.s).slice(0, limit).map(({ video, reason }) => ({ video, reason }));
}

/** Tag di koleksi beserta posisi kenopnya (untuk layar "Atur tag"). */
export function tagMoods(videos, map = {}) {
  const seen = new Map();
  for (const v of videos) for (const t of v.tags || []) { const k = key(t); if (!seen.has(k)) seen.set(k, { tag: t, key: k, n: 0 }); seen.get(k).n++; }
  return [...seen.values()].sort((a, b) => b.n - a.n).map((x) => ({ ...x, mood: moodOfTag(x.key, map), custom: Object.prototype.hasOwnProperty.call(map, x.key) }));
}
