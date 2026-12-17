// Dialog kenop (v49): Timer tidur dengan kenop putar & Kenop suasana. Dimuat saat pertama dipakai.

import { modal } from './dialogs.js';
import { createKnob } from './knob.js';
import { MOODS, MOOD_HINTS, buildMoodQueue, tagMoods } from './mood.js';
import { escapeHtml } from './utils.js';
import { titleOf } from './titles.js';
import { thumbUrl } from './metadata.js';

const REASON = { tag: 'Tag cocok', favorit: 'Favorit', lama: 'Lama', sering: 'Sering', koleksi: '' };

/** Timer tidur: kenop 0–120 menit (per 5), atau "akhir lagu ini". */
export function sleepKnobDialog({ sleepTimer }) {
  const timed = sleepTimer.active && !sleepTimer.endOfTrack;
  const start = timed ? Math.min(120, Math.max(5, Math.ceil(sleepTimer.remaining() / 60 / 5) * 5)) : 30;
  let track = sleepTimer.endOfTrack;
  const body = document.createElement('div');
  body.className = 'knob-dialog sleep-knob';
  body.innerHTML = `<div class="kd-read">
      <span class="kd-label"><i class="kd-lamp" aria-hidden="true"></i>Timer tidur</span>
      <b class="kd-value" aria-live="polite"></b>
      <span class="kd-hint">Suara dipelankan di 90 detik terakhir, lalu berhenti.</span>
      <button type="button" class="chip kd-track" aria-pressed="false">Akhir lagu ini</button>
    </div>`;
  const read = body.querySelector('.kd-value');
  const lamp = body.querySelector('.kd-lamp');
  const trackBtn = body.querySelector('.kd-track');
  const show = (v) => {
    const on = track || v > 0;
    read.textContent = track ? 'Akhir lagu' : v > 0 ? `${v} mnt` : 'Mati';
    lamp.classList.toggle('on', on);
    trackBtn.setAttribute('aria-pressed', String(track));
    trackBtn.classList.toggle('on', track);
    body.classList.toggle('is-track', track);
  };
  const knob = createKnob({
    min: 0, max: 120, step: 5, value: timed ? start : track ? 0 : start, label: 'Lama timer tidur (menit)', size: 176,
    valueText: (v) => (v > 0 ? `${v} menit` : 'mati'),
    onInput: (v) => { track = false; show(v); },
  });
  body.prepend(knob.el);
  trackBtn.addEventListener('click', () => { track = !track; show(knob.value); });
  show(knob.value);
  return modal({
    title: 'Timer tidur',
    body,
    actions: [
      { label: 'Batal', value: null },
      { label: 'Simpan', variant: 'primary', value: () => (track ? 'track' : knob.value) },
    ],
    onOpen: () => body.querySelector('.knob').focus({ preventScroll: true }),
  }).then((res) => {
    if (res == null) return;
    if (res === 'track') { if (!sleepTimer.endOfTrack) sleepTimer.set('track'); return; }
    if (res === 0) { if (sleepTimer.active) sleepTimer.set(0); return; }
    if (timed && Math.abs(res * 60 - sleepTimer.remaining()) < 150) return; // tidak diubah
    sleepTimer.set(res);
  });
}

/** Kenop suasana: susun antrean dari koleksi sendiri. play(list, moodName) dipanggil bila pengguna memutar. */
export function moodKnobDialog({ store, play }) {
  const videos = Object.values(store.data.videos).filter((v) => v.unavailable !== 'gone');
  if (!videos.length) return modal({ title: 'Kenop suasana', body: '<p>Tambahkan beberapa lagu dulu, lalu kenop ini bisa menyusun antrean dari koleksimu.</p>', actions: [{ label: 'Oke', value: null }] });
  const map = { ...(store.ui.moodMap || {}) };
  let level = Number.isInteger(store.ui.moodLevel) ? store.ui.moodLevel : 1;
  let list = [];
  const body = document.createElement('div');
  body.className = 'knob-dialog mood-knob';
  body.innerHTML = `<div class="kd-read">
      <span class="kd-label">Suasana</span>
      <b class="kd-mood"></b>
      <p class="kd-hint"></p>
    </div>
    <ol class="kd-preview" aria-label="Pratinjau antrean"></ol>
    <details class="kd-tags"><summary>Atur tag suasana</summary><div class="kd-tag-list"></div></details>`;
  const knob = createKnob({
    min: 0, max: 4, step: 1, value: level, label: 'Suasana', size: 164,
    labels: MOODS.map((text, i) => ({ value: i, text })),
    valueText: (v) => MOODS[v],
    onInput: (v) => { level = v; refresh(); },
  });
  body.prepend(knob.el);

  function refresh() {
    list = buildMoodQueue(videos, level, { map, limit: 25 });
    body.querySelector('.kd-mood').textContent = MOODS[level];
    body.querySelector('.kd-hint').textContent = MOOD_HINTS[level];
    body.querySelector('.kd-preview').innerHTML = list.slice(0, 5).map(({ video, reason }, i) => `<li>
      <span class="kd-no">${String(i + 1).padStart(2, '0')}</span>
      <img src="${thumbUrl(video.youtubeId, 'default')}" alt="" loading="lazy" decoding="async">
      <span class="kd-song"><b translate="no">${escapeHtml(titleOf(video) || video.youtubeId)}</b><small translate="no">${escapeHtml(video.channel || '')}</small></span>
      ${REASON[reason] ? `<em>${REASON[reason]}</em>` : ''}</li>`).join('');
    const btn = body.closest('.modal') && body.closest('.modal').querySelector('.modal-actions .btn-primary');
    if (btn) btn.textContent = `Putar · ${list.length} lagu`;
  }
  function renderTags() {
    const rows = tagMoods(videos, map);
    body.querySelector('.kd-tag-list').innerHTML = rows.length
      ? rows.map((r) => `<label class="kd-tag"><span translate="no">#${escapeHtml(r.tag)}</span><select data-tag="${escapeHtml(r.key)}" aria-label="Suasana untuk #${escapeHtml(r.tag)}">
          <option value="">${r.custom || r.mood == null ? 'Otomatis' : `Otomatis (${MOODS[r.mood]})`}</option>
          ${MOODS.map((m, i) => `<option value="${i}"${r.custom && r.mood === i ? ' selected' : ''}>${m}</option>`).join('')}
        </select></label>`).join('')
      : '<p class="muted small">Belum ada tag. Beri tag di lagu (mis. #galau, #gym) supaya kenop bisa membedakan suasana.</p>';
  }
  body.querySelector('.kd-tag-list').addEventListener('change', (e) => {
    const sel = e.target.closest('select[data-tag]');
    if (!sel) return;
    if (sel.value === '') delete map[sel.dataset.tag]; else map[sel.dataset.tag] = Number(sel.value);
    store.ui.moodMap = { ...map };
    store.saveUiQuiet();
    renderTags();
    refresh();
  });
  renderTags();
  refresh();
  return modal({
    title: 'Kenop suasana',
    body,
    actions: [
      { label: 'Batal', value: null },
      { label: 'Putar', variant: 'primary', value: () => level },
    ],
    onOpen: () => { refresh(); body.querySelector('.knob').focus({ preventScroll: true }); },
  }).then((res) => {
    if (res == null || !list.length) return;
    store.ui.moodLevel = res;
    store.saveUiQuiet();
    play(list.map((x) => x.video), MOODS[res]);
  });
}
