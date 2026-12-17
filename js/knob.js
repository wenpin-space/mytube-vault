// Kenop putar (v49): kontrol "fisik" untuk timer tidur & kenop suasana.
// Diputar dengan jari/mouse (seret melingkar), roda mouse, atau keyboard (panah, PageUp/Down, Home/End).
// Tiap klik (detent) memberi getaran kecil di HP Android. Aksesibel sebagai role="slider".

export const SWEEP = 270; // derajat putaran dari nilai minimum ke maksimum

/** Sudut penunjuk (derajat, 0 = atas) untuk sebuah nilai. Murni. */
export function knobAngle(value, min, max, sweep = SWEEP) {
  if (max <= min) return -sweep / 2;
  const t = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return -sweep / 2 + t * sweep;
}

/** Nilai (dibulatkan ke `step`) untuk sudut penunjuk. Sudut di "celah" bawah ditempelkan ke ujung terdekat. Murni. */
export function valueFromAngle(deg, min, max, step = 1, sweep = SWEEP) {
  let a = ((deg + 180) % 360 + 360) % 360 - 180; // −180..180
  const half = sweep / 2;
  if (a > half) a = half;
  if (a < -half) a = -half;
  const raw = min + ((a + half) / sweep) * (max - min);
  const v = Math.round((raw - min) / step) * step + min;
  return Math.max(min, Math.min(max, Number(v.toFixed(6))));
}

/**
 * Buat kenop. opts: { min, max, step, value, label, labels: [{ value, text }], valueText(v), onInput(v), size }
 * Hasil: { el, get value(), set(v) }
 */
export function createKnob({ min = 0, max = 100, step = 1, value = 0, label = '', labels = null, valueText = (v) => String(v), onInput = () => {}, size = 168 } = {}) {
  const wrap = document.createElement('div');
  wrap.className = `knob-wrap${labels ? ' has-labels' : ''}`;
  wrap.style.setProperty('--knob', `${size}px`);
  const ticks = [];
  const count = labels ? labels.length : Math.min(28, Math.round((max - min) / step) + 1);
  for (let i = 0; i < count; i++) {
    const v = labels ? labels[i].value : min + ((max - min) * i) / (count - 1);
    const major = labels || i % Math.max(1, Math.round((count - 1) / 6)) === 0;
    ticks.push(`<i class="knob-tick${major ? ' major' : ''}" style="--a:${knobAngle(v, min, max)}deg"></i>`);
  }
  const lab = labels ? labels.map((l) => {
    const a = (knobAngle(l.value, min, max) * Math.PI) / 180;
    return `<button type="button" class="knob-label" data-v="${l.value}" tabindex="-1" style="--lx:${Math.sin(a).toFixed(3)};--ly:${(-Math.cos(a)).toFixed(3)}">${l.text}</button>`;
  }).join('') : '';
  wrap.innerHTML = `<div class="knob-ring" aria-hidden="true">${ticks.join('')}</div>${lab}
    <div class="knob" role="slider" tabindex="0" aria-label="${label}" aria-valuemin="${min}" aria-valuemax="${max}">
      <span class="knob-cap"><span class="knob-ptr"></span></span>
    </div>`;
  const knob = wrap.querySelector('.knob');
  const cap = wrap.querySelector('.knob-cap');
  let cur = null;

  function set(v, fromUser = false) {
    const nv = Math.max(min, Math.min(max, Math.round((v - min) / step) * step + min));
    if (nv === cur) return;
    const first = cur == null;
    cur = nv;
    cap.style.transform = `rotate(${knobAngle(nv, min, max)}deg)`;
    knob.setAttribute('aria-valuenow', String(nv));
    knob.setAttribute('aria-valuetext', valueText(nv));
    wrap.querySelectorAll('.knob-label').forEach((b) => b.classList.toggle('on', Number(b.dataset.v) === nv));
    if (!first && fromUser) {
      try { if (navigator.vibrate) navigator.vibrate(6); } catch { /* tidak didukung */ }
      onInput(nv);
    }
  }
  set(value);

  // seret melingkar
  let drag = null;
  const angleAt = (e) => {
    const r = knob.getBoundingClientRect();
    return (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
  };
  knob.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    knob.focus({ preventScroll: true });
    knob.setPointerCapture(e.pointerId);
    drag = e.pointerId;
    knob.classList.add('turning');
    set(valueFromAngle(angleAt(e), min, max, step), true);
  });
  knob.addEventListener('pointermove', (e) => { if (drag === e.pointerId) set(valueFromAngle(angleAt(e), min, max, step), true); });
  const end = (e) => { if (drag === e.pointerId) { drag = null; knob.classList.remove('turning'); } };
  knob.addEventListener('pointerup', end);
  knob.addEventListener('pointercancel', end);
  knob.addEventListener('wheel', (e) => { e.preventDefault(); set(cur + (e.deltaY < 0 ? step : -step), true); }, { passive: false });
  knob.addEventListener('keydown', (e) => {
    const big = Math.max(step, Math.round((max - min) / 8 / step) * step);
    const d = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: big, PageDown: -big }[e.key];
    if (d) { e.preventDefault(); set(cur + d, true); return; }
    if (e.key === 'Home') { e.preventDefault(); set(min, true); }
    if (e.key === 'End') { e.preventDefault(); set(max, true); }
  });
  wrap.querySelectorAll('.knob-label').forEach((b) => b.addEventListener('click', () => { set(Number(b.dataset.v), true); knob.focus({ preventScroll: true }); }));

  return { el: wrap, get value() { return cur; }, set: (v) => set(v, false) };
}
