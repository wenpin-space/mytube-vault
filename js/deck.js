// Deck (v49): bagian "perangkat hi-fi" dari layar Sedang diputar.
//  - strip layar: "LAGU 04/24 · NAMA PLAYLIST" + lampu timer tidur / kecepatan (HP & panel kanan PC)
//  - cuplikan lirik di layar Sedang diputar HP (baris yang sedang dinyanyikan, ketuk untuk melompat)
//  - cincin progres di piringan mini player (variabel CSS --p di #dock)
// Tidak ada yang menimpa pemutar YouTube; semua hanya membaca keadaan player.

import { escapeHtml } from './utils.js';
import { lyricWindow } from './nowpanel.js';
import { isPhone } from './mobile.js';

const pad = (n, w) => String(n).padStart(w, '0');

/** Sisa waktu "mm:ss" (atau "j:mm:ss" bila ≥ 1 jam). Murni. */
export function clock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h ? `${h}:${pad(m, 2)}:${pad(r, 2)}` : `${pad(m, 2)}:${pad(r, 2)}`;
}

/**
 * Isi strip layar (murni, mudah diuji).
 * → { track: 'Lagu 04/24', source: 'Playlist Utama', status: 'Tidur 24:59' | 'Tidur · akhir lagu' | '1.25×' | '', rec: bool }
 */
export function readoutParts({ pos = 0, total = 0, source = '', rate = 1, sleepSec = 0, sleepTrack = false } = {}) {
  const w = Math.max(2, String(total).length);
  const track = total > 0 && pos > 0 ? `Lagu ${pad(pos, w)}/${pad(total, w)}` : '';
  const bits = [];
  if (sleepTrack) bits.push('Tidur · akhir lagu');
  else if (sleepSec > 0) bits.push(`Tidur ${clock(sleepSec)}`);
  if (rate && rate !== 1) bits.push(`${rate}×`);
  return { track, source: source || '', status: bits.join(' · '), rec: !!(sleepTrack || sleepSec > 0) };
}

export function createDeck({ player, store, lyrics, sleepTimer, sourceName }) {
  const dock = document.getElementById('dock');
  const lyr = document.getElementById('np-lyr');
  const lyrLines = document.getElementById('np-lyr-lines');
  const lyrState = document.getElementById('np-lyr-state');
  let roKey = '';
  let lyrKey = '';
  let loadedFor = '';

  function renderReadout() {
    const cur = player.current;
    const parts = readoutParts({
      pos: cur ? player.pos + 1 : 0,
      total: cur ? player.order.length : 0,
      source: cur ? sourceName() : '',
      rate: player.rate,
      sleepSec: sleepTimer.active && !sleepTimer.endOfTrack ? sleepTimer.remaining() : 0,
      sleepTrack: sleepTimer.endOfTrack,
    });
    const key = JSON.stringify(parts);
    if (key === roKey) return;
    roKey = key;
    const left = [parts.track && `<span>${parts.track}</span>`, parts.source && `<span translate="no">${escapeHtml(parts.source)}</span>`]
      .filter(Boolean).join('<span class="ro-dot" aria-hidden="true"> · </span>');
    const right = parts.status ? `<span class="ro-status">${parts.rec ? '<i class="ro-rec" aria-hidden="true"></i>' : ''}<span>${parts.status}</span></span>` : '';
    document.querySelectorAll('.np-readout').forEach((el) => {
      el.innerHTML = `<span class="ro-left">${left}</span>${right}`;
      el.classList.toggle('rec', parts.rec);
    });
  }

  const npOpen = () => document.body.classList.contains('np-open');

  /** Cuplikan lirik (HP, layar Sedang diputar). Dipanggil ±2× per detik. */
  function tickLyrics() {
    if (!player.current || !npOpen() || !isPhone()) return;
    const id = player.current.youtubeId;
    if (loadedFor !== id) { loadedFor = id; lyrKey = ''; lyrics.load(); }
    const p = lyrics.peek(player.time());
    if (p.state === 'synced') {
      const [from, to] = lyricWindow(p.lines.length, p.active, 1, 2);
      const k = `s:${id}:${from}:${p.active}`;
      if (k === lyrKey) return;
      lyrKey = k;
      lyr.hidden = false;
      lyr.dataset.state = 'synced';
      lyrState.textContent = 'Lirik · tersinkron';
      lyrLines.innerHTML = p.lines.slice(from, to).map((l, i) => {
        const n = from + i;
        const cls = n === p.active ? 'now' : n < p.active ? 'past' : '';
        return `<p class="${cls}" data-t="${l.t}">${escapeHtml(l.text) || '♪'}</p>`;
      }).join('');
      return;
    }
    const k = `${p.state}:${id}`;
    if (k === lyrKey) return;
    lyrKey = k;
    lyr.dataset.state = p.state;
    if (p.state === 'plain') {
      lyr.hidden = false;
      lyrState.textContent = 'Lirik · teks';
      lyrLines.innerHTML = p.text.split(/\r?\n/).filter((l) => l.trim()).slice(0, 3).map((l) => `<p>${escapeHtml(l)}</p>`).join('');
    } else if (p.state === 'loading') {
      lyr.hidden = false;
      lyrState.textContent = 'Lirik';
      lyrLines.innerHTML = '<p class="np-lyr-note">Mencari lirik…</p>';
    } else {
      // tidak ada lirik / instrumental / gagal: cuplikan tidak ditampilkan sama sekali
      lyr.hidden = true;
      lyrLines.innerHTML = '';
    }
  }

  function tickRing() {
    const d = player.duration();
    const p = d > 0 ? Math.min(100, Math.max(0, (player.time() / d) * 100)) : 0;
    dock.style.setProperty('--ring', `${p.toFixed(1)}%`);
  }

  // ketuk baris lirik → lompat ke baris itu; geser ke atas di kartu → buka lirik penuh
  lyr.addEventListener('click', (e) => {
    const line = e.target.closest('.np-lyr-lines p[data-t]');
    if (line) player.seek(Math.max(0, Number(line.dataset.t)));
  });
  let y0 = null;
  lyr.addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; }, { passive: true });
  lyr.addEventListener('touchend', (e) => {
    if (y0 == null) return;
    const dy = e.changedTouches[0].clientY - y0;
    y0 = null;
    if (dy < -48) lyr.querySelector('[data-action=lyrics-toggle]').click();
  }, { passive: true });

  sleepTimer.onChange(() => renderReadout());
  player.on((type) => { if (type === 'track' || type === 'queue') { roKey = ''; renderReadout(); } });

  return {
    render() { roKey = ''; renderReadout(); },
    tick() { renderReadout(); tickRing(); tickLyrics(); },
  };
}
