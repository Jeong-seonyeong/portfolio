/* 소리, 마우스 모양, 도장 글씨, 음악이 끊기지 않는 화면 이동. 모든 페이지가 함께 쓴다 */
(() => {
const lite = document.currentScript.hasAttribute('data-lite'), root = document.documentElement, $$ = (s, r = document) => [...r.querySelectorAll(s)], el = (c, h = '') => { const d = document.createElement('div'); d.className = c; d.innerHTML = h; d.setAttribute('aria-hidden', 'true'); return d; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches, keep = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

/* 소리: 파일 없이 그 자리에서 만든다. 처음 누른 뒤부터 나고, 위쪽 버튼으로 끈다 */
let ac, out, on = keep.get('sound') !== 'off'; const N = [392, 440, 523.25, 587.33, 659.25, 783.99, 880];
const wake = () => { if (!on) return; try { if (!ac) { ac = new AudioContext(); out = ac.createGain(); out.gain.value = .5; const lp = ac.createBiquadFilter(); lp.frequency.value = 6500; out.connect(lp); lp.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); } catch (e) { on = false; } };
const env = (g, t, d, v) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
const tone = (f, d, v, type = 'sine', at = 0, to = f) => { const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d * .8); env(g, t, d, v); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02); };
const hiss = (d, v, f, to = f, at = 0) => { const t = ac.currentTime + at, n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.Q.value = .9; q.frequency.setValueAtTime(f, t); q.frequency.exponentialRampToValueAtTime(to, t + d); env(g, t, d, v); s.connect(q).connect(g).connect(out); s.start(t); };
const S = { tap() { tone(210, .09, .35, 'triangle', 0, 95); hiss(.035, .25, 2200); }, stamp() { tone(130, .26, .9, 'sine', 0, 46); hiss(.1, .4, 800, 300); [0, 2, 4].forEach((n, i) => tone(N[n], .7, .13, 'sine', .16 + i * .08)); }, note(i) { tone(N[i % 7], .32, .085); tone(N[i % 7] * 2, .18, .03); }, page() { hiss(.3, .35, 500, 3200); hiss(.06, .2, 1500, 700, .26); }, scene(i) { [[4, 2, 1, 0], [0, 2, 4, 5], [2, 4, 5, 6], [0, 2, 4, 5, 6]][i].forEach((n, k) => { tone(N[n], 1.3, .11, 'sine', k * .13); tone(N[n] * 2.01, .7, .025, 'sine', k * .13); }); } };
window.SND = new Proxy(S, { get: (t, k) => (...a) => { if (on && ac && ac.state !== 'closed') t[k](...a); } }); const SND = window.SND;
const framed = window.name === 'muni' && top !== self, send = m => parent.postMessage({ muni: 1, ...m }, '*');   // 다른 페이지 위에 열린 상태인지
addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true); addEventListener('click', wake, true);

/* 배경 음악: 처음 누른 뒤부터 흐르고, 페이지를 옮겨도 듣던 자리에서 이어진다 */
const bg = framed ? { paused: true } : new Audio('assets/sound/bgm.m4a'); bg.loop = true; bg.preload = 'none'; bg.volume = 0; let fid = 0, hold = false, woke = -1e4, fails = 0, spot = 0; try { spot = +sessionStorage.getItem('bgm') || 0; } catch (e) {}
const VOL = .55, slide = (to, ms, then) => { clearInterval(fid); const a = bg.volume, t0 = performance.now(); fid = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); bg.volume = a + (to - a) * k; if (k === 1) { clearInterval(fid); then && then(); } }, 40); };
const play = () => { if (framed) return send({ k: 'poke' }); if (!on || hold || document.hidden) return; if (!bg.paused) return slide(VOL, 700); if (spot && !bg.currentTime) { const s = spot; spot = 0; bg.addEventListener('loadedmetadata', () => { bg.currentTime = s % (bg.duration || 160); }, { once: true }); } const r = bg.play(); r && r.then(() => { fails = 0; if (!on || hold) return bg.pause(); root.classList.add('bgm'); slide(VOL, 1800); }).catch(() => fails++); };
const stop = (ms = 500) => framed ? 0 : bg.paused || slide(0, ms, () => bg.pause());
window.BGM = { hold(v) { hold = v; if (framed) return send({ k: 'hold', v }); v ? stop(350) : play(); }, el: bg };
if (!framed) { addEventListener('pagehide', () => { try { sessionStorage.setItem('bgm', bg.paused && !bg.currentTime ? spot : bg.currentTime); } catch (e) {} bg.pause(); }); addEventListener('pageshow', e => { if (e.persisted || spot) play(); }); document.addEventListener('visibilitychange', () => document.hidden ? stop(200) : root.classList.contains('bgm') && play()); ['play', 'pause'].forEach(k => bg.addEventListener(k, () => room && tellRoom())); }
['pointerup', 'keydown', 'click'].forEach(k => addEventListener(k, () => { if (!bg.paused || !on || hold) return; if (fails < 3) woke = performance.now(); play(); }, true));

/* 다른 페이지로: 누른 작품이 화면 가득 커지고, 새 페이지에서 걷힌다 */
const key = u => new URL(u, location.href).pathname.replace(/index(\.html)?$/, '').replace(/\.html$/, ''); let showSnd = () => {}, room = null;
const isPage = a => a && !a.target && /^(file:|https?:)$/.test(a.protocol) && a.host === location.host && /\.html$/.test(a.pathname) && key(a.href) !== key(location.href);
const curtain = (c, dark) => { const d = el('leap'); d.style.setProperty('--c', c); d.classList.toggle('dark', !!dark); return d; };
const chars = t => [...t].map((x, i) => x === ' ' ? ' ' : `<i style="--i:${i}">${x.replace(/[<&]/g, '')}</i>`).join('');
const words = t => t.split(' ').map((w, k, a) => `<b>${[...w].map((x, i) => `<i style="--i:${a.slice(0, k).join('').length + i}">${x.replace(/[<&]/g, '')}</i>`).join('')}</b>`).join(' ');
const FIRST = location.href, title0 = document.title; let shown = key(FIRST), busy = false, onReady = null;
const tellRoom = () => { try { room.contentWindow.postMessage({ muni: 1, k: 'state', on, playing: !bg.paused }, '*'); } catch (e) {} };
// 누른 자리의 정보: 위에 열린 페이지에서 누르면 바탕 페이지로 보낸다
const press = (a, e) => { const im = a.querySelector('img'), r = (im || a).getBoundingClientRect(); return { href: a.href, i: im ? im.currentSrc || im.src : '', r: [r.left, r.top, r.width, r.height], x: e.clientX || r.left + r.width / 2, y: e.clientY || r.top + r.height / 2, t: (a.querySelector('h4') || a.querySelector('b') || a).textContent.trim(), c: getComputedStyle(a.closest('.cell') || a).getPropertyValue('--c') || '#ffc94a' }; };
function enter(href, mode) { const u = new URL(href, location.href), k = key(u), old = room; shown = k;
  if (mode === 'push') { try { history.pushState({ muni: u.href }, '', u.href); } catch (e) { try { history.pushState({ muni: u.href }, '', '#' + k.split('/').pop()); } catch (x) {} } }
  if (k === key(FIRST)) { room = null; old && old.remove(); window.COVERED = false; root.classList.remove('covered'); document.title = title0; dispatchEvent(new Event('uncover')); if (mode === 'push') { const t = u.hash.length > 1 && document.getElementById(u.hash.slice(1)); root.style.scrollBehavior = 'auto'; t ? t.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: 0, behavior: 'instant' }); root.style.scrollBehavior = ''; } return Promise.resolve(); }
  return new Promise(ok => { const f = document.createElement('iframe'); f.name = 'muni'; f.className = 'room'; f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; f.src = u.href; room = f; let end = 0; const done = () => { if (end) return; end = 1; clearTimeout(id); old && old.remove(); window.COVERED = true; root.classList.add('covered'); tellRoom(); f.focus(); ok(); }, id = setTimeout(() => { location.href = u.href; }, 9000); onReady = t => { document.title = f.title = t; setTimeout(done, 120); }; f.onload = () => setTimeout(done, 200); document.body.append(f); }); }
async function leap(d) {
  if (busy) return; busy = true; if (calm) { await enter(d.href, 'push'); busy = false; return; } const v = curtain(d.c);
  if (d.i) { const g = new Image(), [l, t, w, h] = d.r, W = innerWidth, H = innerHeight, k = Math.max(W / w, H / h); g.src = d.i; v.append(g); g.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px`; g.animate([{ transform: 'none' }, { transform: `translate(${W / 2 - l - w / 2}px,${H / 2 - t - h / 2}px) scale(${k})` }], { duration: 760, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }); }
  v.append(el('leap-t', words(d.t))); document.body.append(v); d.i ? v.animate([{ backgroundColor: 'transparent' }, { backgroundColor: d.c }], { duration: 400, fill: 'forwards' }) : v.animate([{ clipPath: `circle(0 at ${d.x}px ${d.y}px)` }, { clipPath: `circle(150% at ${d.x}px ${d.y}px)` }], { duration: 620, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' });
  setTimeout(async () => { await enter(d.href, 'push'); setTimeout(() => { v.animate([{ transform: 'none' }, { transform: 'translateY(-102%)' }], { duration: 720, easing: 'cubic-bezier(.75,0,.2,1)', fill: 'forwards' }).onfinish = () => v.remove(); busy = false; }, 160); }, d.i ? 1050 : 720);
}
if (framed) { addEventListener('message', e => { const m = e.data; if (e.source !== parent || !m || !m.muni || m.k !== 'state') return; bg.paused = !m.playing; root.classList.toggle('bgm', m.playing); if (on !== m.on) { on = m.on; showSnd(); } }); addEventListener('DOMContentLoaded', () => send({ k: 'ready', t: document.title })); }
else { addEventListener('message', e => { const m = e.data; if (!room || e.source !== room.contentWindow || !m || !m.muni) return; if (m.k === 'ready') onReady && onReady(String(m.t)); if (m.k === 'poke') { play(); } if (m.k === 'hold') window.BGM.hold(!!m.v); if (m.k === 'snd') { on = !!m.on; showSnd(); on ? play() : stop(); } if (m.k === 'go') { const u = new URL(m.d.href, location.href); if (/^(file:|https?:)$/.test(u.protocol) && u.host === location.host && /\.html$/.test(u.pathname)) leap(m.d); } });
  addEventListener('popstate', e => { const to = e.state && e.state.muni || FIRST; if (key(to) !== shown) enter(to); }); }
addEventListener('pageshow', e => { if (e.persisted) $$('.leap').forEach(d => d.remove()); });

/* 제목은 화면에 들어올 때 도장을 찍듯 나타난다 */
function stampIn(h) { if (calm || h.children.length) return; const t = h.textContent.trim(); h.setAttribute('aria-label', t); h.innerHTML = words(t); h.classList.add('pressed'); setTimeout(() => { h.textContent = t; h.classList.remove('pressed'); h.removeAttribute('aria-label'); }, 700 + t.length * 28); }

addEventListener('DOMContentLoaded', () => {
  document.addEventListener('click', e => { const a = e.target.closest('a'); if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !isPage(a)) return; e.preventDefault(); if (document.querySelector('.leap')) return; SND.stamp(); const d = press(a, e); framed ? send({ k: 'go', d }) : leap(d); });
  document.addEventListener('click', e => { const b = e.target.closest('a,button'); if (!b || isPage(b) || b.closest('.book-nav') || b.classList.contains('snd')) return; b.closest('.tiles') ? SND.stamp() : SND.tap(); }, true);
  const mute = document.querySelector('.snd'); if (mute) { const show = () => { mute.setAttribute('aria-pressed', on); mute.title = on ? '소리 끄기' : '소리 켜기'; }; // 음악이 아직 안 나올 때 누르면 끄지 않고 켠다
    showSnd = show;
    mute.onclick = () => { if (on && performance.now() - woke < 400) return; on = !on; keep.set('sound', on ? 'on' : 'off'); if (framed) send({ k: 'snd', on }); if (on) { wake(); SND.stamp(); play(); } else stop(); show(); }; show(); }
  if (fine) $$('.work a, .tiles button, .all, .orb').forEach((b, i) => b.addEventListener('pointerenter', () => SND.note(i)));
  const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); stampIn(x.target); } }), { threshold: .4 }); $$('[data-mix]').forEach(h => io.observe(h));
  // 총 경력: 1부터 빠르게 올라가며 그럴수록 뒤에 깔린 호랑이 그림이 떠오른다
  $$('.years .yr').forEach(b => { const box = b.closest('.total'), end = +b.textContent; if (calm) return; let id = 0; const go = n => { b.textContent = n; b.classList.remove('hop', 'fin'); void b.offsetWidth; b.classList.add(n === end ? 'fin' : 'hop'); box.style.setProperty('--lit', n / end); if (n === end) return SND.stamp(); SND.note(n); id = setTimeout(go, 135, n + 1); };
    new IntersectionObserver(([e]) => { clearTimeout(id); if (e.isIntersecting) go(1); else { b.textContent = end; b.classList.remove('hop', 'fin'); } }, { threshold: .55 }).observe(box); });
  $$('.turn').forEach(t => { const it = [...t.children]; it.forEach(i => i.innerHTML = chars(i.textContent)); it[0].classList.add('on'); if (calm) return; let k = 0, id = 0; const go = () => { it[k].classList.remove('on'); it[k].classList.add('off'); const o = it[k]; setTimeout(() => o.classList.remove('off'), 300); k = (k + 1) % it.length; it[k].classList.add('on'); }; new IntersectionObserver(([e]) => { clearInterval(id); if (e.isIntersecting) id = setInterval(go, 1150); }).observe(t); });

  /* 마우스: 별 하나와 뒤따라오는 동그라미. 작품 위에서는 커지며 무엇을 할 수 있는지 알려준다 */
  if (!fine || lite) return; const cur = el('cur', '<div class="cur-d"><span></span></div><svg class="cur-s" viewBox="-20 -20 40 40"><path d="M0-17C2.5-5 5-2.5 17 0 5 2.5 2.5 5 0 17-2.500 5-5 2.500-17 0-5-2.500-2.500-5 0-17Z"/></svg>'), disc = cur.firstChild, star = cur.lastChild, tag = disc.firstChild; document.body.append(cur);
  const SAY = [['.made a', '작품 보기'], ['.photos', ''], ['.to-works', '작품으로'], ['.tiles button', '크게 보기'], ['.pages', '넘기기'], ['.v-go', '재생'], ['dialog .all-pics', '']]; let x = 0, y = 0, dx = 0, dy = 0, id = 0, seen = false;
  const run = () => { dx += (x - dx) * .2; dy += (y - dy) * .2; disc.style.translate = `${dx}px ${dy}px`; id = Math.abs(x - dx) + Math.abs(y - dy) > .3 ? requestAnimationFrame(run) : 0; };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; x = e.clientX; y = e.clientY; if (!seen) { seen = true; dx = x; dy = y; root.classList.add('cur-on'); } star.style.translate = `${x}px ${y}px`; if (!id) id = requestAnimationFrame(run);
    const t = e.target.closest ? e.target : null, s = t && SAY.find(([q]) => t.closest(q)), big = s && s[1]; cur.classList.toggle('big', !!big); cur.classList.toggle('gone', !!(t && t.closest('video'))); if (big && tag.textContent !== big) tag.textContent = big; cur.classList.toggle('hot', !big && !!(t && t.closest('a,button'))); }, { passive: true });
  addEventListener('pointerdown', () => { cur.classList.remove('hit'); void cur.offsetWidth; cur.classList.add('hit'); }); root.addEventListener('mouseleave', () => cur.classList.add('gone')); root.addEventListener('mouseenter', () => cur.classList.remove('gone'));
  $$('dialog').forEach(d => new MutationObserver(() => { cur.classList.remove('big', 'hot'); (d.open ? d : document.body).append(cur); }).observe(d, { attributes: true, attributeFilter: ['open'] }));
});
})();
