/* 어바웃미: 금빛 실이 네 기운을 지나 백호에 닿으면 무늬가 번진다 */
(() => {
const $ = s => document.querySelector(s), box = $('#about'), svg = $('.thread'), line = svg.querySelector('.line'), guide = svg.querySelector('.guide'), tip = svg.querySelector('.tip'), orbs = [...document.querySelectorAll('.orb')], tiger = $('.tiger');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, cl = v => Math.min(1, Math.max(0, v)); let L = 1, stops = [], g = 0, r = 0, on = false, id = 0;
if (calm) { box.classList.add('calm'); orbs.forEach(o => o.classList.add('lit')); tiger.style.setProperty('--r', 1); }
// 메달 한가운데를 부드럽게 잇는 길
function path() {
  const b = box.getBoundingClientRect(), W = b.width, at = e => { const q = e.getBoundingClientRect(); return [q.left - b.left + q.width / 2, q.top - b.top + q.height / 2]; }, o = orbs.map(at), t = tiger.getBoundingClientRect(), q = box.querySelector('.qi').getBoundingClientRect(), top = q.top - b.top, end = q.bottom - b.top, tx = t.left - b.left + t.width * .5, ty = t.top - b.top + 4, wide = o[1][0] - o[0][0] > 100 && Math.abs(o[1][1] - o[0][1]) < 200;
  svg.setAttribute('viewBox', `0 0 ${W} ${b.height}`); let d = `M${W / 2} ${top - 58}`; const cum = [], to = s => { d += s; line.setAttribute('d', d); }, mark = () => cum.push(line.getTotalLength());
  if (wide) { const [a, c, e, s] = o, m = (p, n) => { const x = (p[0] + n[0]) / 2; return `C${x} ${p[1] - 40} ${x} ${n[1] - 40} ${n}`; }; to(`C${W / 2 - 60} ${top - 18} ${a[0]} ${top - 40} ${a}`); mark(); to(m(a, c)); mark(); to(m(c, e)); mark(); to(m(e, s)); mark();
    // 태양에서 오른쪽 화면 밖으로 나갔다가, 글이 끝난 아래 틈으로 돌아와 호랑이에 닿는다
    const gap = (end + ty) / 2, X = W + 50; to(`C${s[0] + (X - s[0]) * .5} ${s[1] - 30} ${X} ${s[1] - 60} ${X} ${s[1] + 40}L${X} ${gap - 50}C${X} ${gap + 8} ${W - 60} ${gap - 6} ${tx + (W - tx) * .5} ${gap}S${tx} ${gap - 14} ${tx} ${ty}`); }
  else { const r = [...document.querySelectorAll('.qi li')].map(l => { const z = l.getBoundingClientRect(); return [z.top - b.top, z.bottom - b.top]; }); to(`C${W / 2} ${top - 20} ${o[0][0]} ${top - 34} ${o[0]}`); mark(); for (let i = 1; i < 4; i++) { const [x0, y] = o[i - 1], [x1, z] = o[i], g = (r[i - 1][1] + r[i][0]) / 2; to(`L${x0} ${g - 16}C${x0} ${g + 6} ${x1} ${g - 6} ${x1} ${g + 16}L${o[i]}`); mark(); } const [x, y] = o[3], g = (r[3][1] + ty) / 2; to(`L${x} ${g - 20}C${x} ${g + 10} ${tx} ${g - 10} ${tx} ${ty}`); }
  cum.push(line.getTotalLength()); guide.setAttribute('d', d); L = cum.at(-1); stops = cum.slice(0, 4); line.style.strokeDasharray = L; paint();
}
function paint() { if (calm) return; const n = g * L; line.style.strokeDashoffset = L - n; const q = line.getPointAtLength(n); tip.setAttribute('transform', `translate(${q.x} ${q.y}) rotate(${n * .25}) scale(${g > .001 && g < .999 ? 1 : 0})`); orbs.forEach((o, i) => o.classList.toggle('lit', n >= stops[i] - 30)); tiger.style.setProperty('--r', r.toFixed(4)); }
function tick() { id = 0; if (!on) return; const b = box.querySelector('.qi').getBoundingClientRect(), t = tiger.getBoundingClientRect(), h = innerHeight, G = cl((h * .80 - b.top) / (t.top - b.top + h * .16)), R = cl((h * .7 - t.top) / (h * .42)); g += (G - g) * .09; r += (R - r) * .09; paint(); id = requestAnimationFrame(tick); }
new IntersectionObserver(([e]) => { on = e.isIntersecting; box.classList.toggle('live', on); if (on && !calm && !id) id = requestAnimationFrame(tick); }).observe(box);
new ResizeObserver(path).observe(box); path();
document.querySelectorAll('.tale > div').forEach(e => new IntersectionObserver(([x], o) => { if (x.isIntersecting) { e.classList.add('in'); o.disconnect(); } }, { threshold: .35 }).observe(e));
})();

/* 첫 화면의 마지막 그림이 노을로, 노을이 밤으로 이어진다 */
(() => { const s = document.querySelector('.sky'); let id = 0; const f = () => { id = 0; s.style.opacity = Math.min(1, scrollY / (innerHeight * .22)); }; addEventListener('scroll', () => { if (!id && scrollY < innerHeight * 1.2) id = requestAnimationFrame(f); }, { passive: true }); f(); addEventListener('load', f); })();
