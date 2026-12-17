// Bongkar rak (v49): membalik koleksi satu per satu seperti di toko piringan — yang paling lama tidak
// diputar muncul lebih dulu. Geser kanan = masuk antrean, geser kiri = lewati. Dimuat saat pertama dipakai.

import { modal } from './dialogs.js';
import { icon } from './icons.js';
import { thumbUrl } from './metadata.js';
import { titleOf } from './titles.js';
import { escapeHtml, timeAgo } from './utils.js';

const DAY = 86400000;
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) / 4294967295;
}

/**
 * Urutan bongkar (murni): lagu yang paling lama "diam" (sejak terakhir diputar, atau sejak ditambahkan bila
 * belum pernah diputar) lebih dulu, dengan sedikit acak harian. Lagu yang diputar < 7 hari lalu dan video
 * yang sudah dihapus tidak ikut.
 */
export function crateOrder(videos, now = Date.now()) {
  const day = new Date(now).toISOString().slice(0, 10);
  return videos
    .filter((v) => v && v.unavailable !== 'gone')
    .map((v) => {
      const ref = Date.parse(v.lastPlayedAt || v.firstAddedAt || '') || now;
      return { v, idle: (now - ref) / DAY };
    })
    .filter((x) => !x.v.lastPlayedAt || x.idle >= 7)
    .map((x) => ({ ...x, s: x.idle + hash(x.v.youtubeId + day) * 21 }))
    .sort((a, b) => b.s - a.s)
    .map((x) => x.v);
}

/** Baris info di bawah judul (murni kecuali timeAgo). */
export function crateInfo(v) {
  const bits = [];
  if (v.lastPlayedAt) bits.push(`Terakhir diputar ${timeAgo(v.lastPlayedAt)}`);
  else if (!v.playCount) bits.push('Belum pernah diputar');
  if (v.playCount) bits.push(`${v.playCount}× total`);
  if (!v.lastPlayedAt && v.firstAddedAt) bits.push(`ditambahkan ${timeAgo(v.firstAddedAt)}`);
  return bits.join(' · ');
}

export function crateDialog({ store, player, play }) {
  const order = crateOrder(Object.values(store.data.videos));
  if (!order.length) {
    return modal({ title: 'Bongkar rak', body: '<p>Semua lagumu baru saja diputar. Coba lagi beberapa hari lagi, atau tambahkan lagu baru.</p>', actions: [{ label: 'Oke', value: null }] });
  }
  let i = 0;
  const picked = [];
  const body = document.createElement('div');
  body.className = 'crate';
  body.innerHTML = `
    <p class="crate-lead"><span class="serif">Lagu yang terlupa</span> dari koleksimu sendiri, yang paling lama tidak diputar lebih dulu.</p>
    <div class="crate-stage">
      <span class="crate-back b1" aria-hidden="true"></span><span class="crate-back b2" aria-hidden="true"></span>
      <div class="crate-card" tabindex="-1">
        <span class="crate-disc" aria-hidden="true"></span>
        <span class="crate-sleeve"><img alt="" decoding="async"></span>
      </div>
    </div>
    <div class="crate-meta">
      <span class="crate-count"></span>
      <b class="crate-title" translate="no"></b>
      <span class="crate-sub" translate="no"></span>
      <span class="crate-info"></span>
    </div>
    <div class="crate-actions">
      <button type="button" class="btn crate-skip" data-c="skip">${icon('chevronLeft')}<span>Lewati</span></button>
      <button type="button" class="btn crate-listen" data-c="listen" aria-label="Dengar sekarang" title="Dengar sekarang">${icon('play', 'fill')}</button>
      <button type="button" class="btn btn-primary crate-take" data-c="take"><span>Antrean</span>${icon('chevronRight')}</button>
    </div>
    <p class="crate-hint">Atau geser kartunya ke kiri / kanan</p>
    <div class="crate-tray" hidden><span class="crate-tray-text"><i aria-hidden="true"></i><span></span></span><button type="button" class="link-btn" data-c="play-picked">Putar sekarang</button></div>`;
  const card = body.querySelector('.crate-card');
  const img = body.querySelector('.crate-sleeve img');

  function show() {
    const v = order[i];
    if (!v) {
      body.classList.add('done');
      body.querySelector('.crate-meta').innerHTML = `<b class="crate-title"><span class="serif">Rak sudah habis dibongkar.</span></b><span class="crate-info">${picked.length ? `${picked.length} lagu kamu ambil hari ini.` : 'Tidak ada yang diambil kali ini.'}</span>`;
      return;
    }
    img.src = thumbUrl(v.youtubeId, 'hqdefault');
    body.querySelector('.crate-count').textContent = `${String(i + 1).padStart(2, '0')}/${String(order.length).padStart(2, '0')}`;
    body.querySelector('.crate-title').textContent = titleOf(v) || v.youtubeId;
    body.querySelector('.crate-sub').textContent = v.channel || '';
    body.querySelector('.crate-info').textContent = crateInfo(v);
    card.style.transform = '';
    card.classList.remove('out-left', 'out-right');
  }
  function tray() {
    const t = body.querySelector('.crate-tray');
    t.hidden = !picked.length;
    t.querySelector('.crate-tray-text span').textContent = `Masuk antrean · ${picked.length}`;
    t.querySelector('[data-c=play-picked]').hidden = !!player.current;
  }
  const entry = (v) => ({ key: `v:${v.youtubeId}`, itemId: null, playlistId: null, index: 0, youtubeId: v.youtubeId, addedAt: v.firstAddedAt, video: v });
  function act(what) {
    const v = order[i];
    if (!v) return;
    if (what === 'take') {
      picked.push(v);
      if (player.current) player.addToQueue(entry(v));
      tray();
    }
    if (what === 'listen') {
      if (player.current) { player.playNext(entry(v)); player.next(); } else play([v]);
    }
    card.classList.add(what === 'skip' ? 'out-left' : 'out-right');
    i++;
    setTimeout(show, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200);
  }

  body.addEventListener('click', (e) => {
    const b = e.target.closest('[data-c]');
    if (!b) return;
    if (b.dataset.c === 'play-picked') { play(picked); body.closest('dialog').querySelector('[data-modal-close]').click(); return; }
    act(b.dataset.c);
  });
  body.addEventListener('keydown', (e) => {
    if (e.target.closest('input, select, textarea')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); act('skip'); }
    if (e.key === 'ArrowRight') { e.preventDefault(); act('take'); }
  });
  // geser kartu
  let sx = null;
  let dx = 0;
  card.addEventListener('pointerdown', (e) => { sx = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.classList.add('dragging'); });
  card.addEventListener('pointermove', (e) => {
    if (sx == null) return;
    dx = e.clientX - sx;
    card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
  });
  const up = () => {
    if (sx == null) return;
    sx = null;
    card.classList.remove('dragging');
    if (dx > 90) act('take'); else if (dx < -90) act('skip'); else card.style.transform = '';
  };
  card.addEventListener('pointerup', up);
  card.addEventListener('pointercancel', up);

  show();
  tray();
  return modal({ title: 'Bongkar rak', body, wide: true, onOpen: () => body.querySelector('.crate-take').focus({ preventScroll: true }) });
}
