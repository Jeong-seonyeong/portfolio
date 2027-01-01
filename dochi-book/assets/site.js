/* 도치씨 그림책: 3D 책 단추, 그림 목록, 크게 보기 */
(() => {
const $ = s => document.querySelector(s);
const P = [
  { t: '학교 가기 무섭다', a: '가방을 싼 도치씨가 학교로 가는 구불구불한 길 앞에 앉아 있다', b: '신입생 도치씨는 너무나 걱정이 되었습니다. 사람들과 사귀는 길이 너무나 험난하고 무서운 것들이 도사리고 있어서 선뜻 나서기가 어려웠습니다. 내가 친구들이랑 잘 사귈 수 있을까? 거절당하면 어쩌지. 내 무서운 표정 때문에 얘들이 쉽게 못 다가오는 거 아닐까?' },
  { t: '난 쟤 별로', a: '이를 드러낸 커다란 여우 앞에서 몸을 둥글게 만 도치씨', b: '“이상해. 싫다. 왜 그렇게 생겼대. 까칠해 보여. 이해할 수 없어. 난 쟤 별로.” 혹시 나를 피해 다니면 어쩌지. 더 이상 혼자는 싫어. 착한 아이가 되자. 속마음을 가시 속에 감추자.' },
  { t: '도와줘!', a: '친구들의 과제를 떠안고 쳇바퀴를 도는 도치씨', b: '작은 동물 친구부터 큰 동물 친구까지 도치씨에게 우르르 몰려왔습니다. 도치씨는 자신의 과제가 아무리 많더라도 끝끝내 거절하지 못했습니다. 자신이 마치 착한 동물이 아니면 안 될 것 같은 두려움 때문이었죠.' },
  { t: '누굴까?', a: '벚꽃이 핀 학교에서 볼을 붉힌 도치씨', b: '예쁜 벚꽃이 휘날리는 5월에 동물 대학교에서 설렘 가득한 MT를 가게 되었습니다. 그런데 도치씨가 고슴도치 전용 이동장 버스를 타고 내리는 그 순간, 도치씨는 첫눈에 반해버렸습니다. 첫눈에 반하게 했던 그녀는 어떤 동물일까요?' },
  { t: '좋은 향기 나', a: '눈이 하트가 된 도치씨와 분홍 목도리를 두른 도시', b: '첫눈에 반해버린 도치씨는 도시의 매력에 푹 빠져버렸습니다. 그래서 자신의 마음을 도시에게 고백하기로 했어요! 떨리는 마음을 두 손을 모아 꼬옥 붙잡고 도시에게 말을 걸었습니다.' },
  { t: '냄새가 없어서 싫어', a: '꽃다발을 내민 도치씨와 고개를 돌린 도시', b: '도치씨의 절절한 고백이 무색하게 단칼에 거절한 도시는 이렇게 말했습니다. 고슴도치 사이에서는 냄새로 상대방의 매력을 느끼는데 도치씨는 아무런 냄새가 나지 않았습니다.' },
  { t: '병원에 가볼까?', a: '고슴도치 병원 앞에서 걱정하는 도치씨', b: '도시에게 매몰차게 거절당한 도치씨는 자신에게 아무런 냄새도 안 난다는 말에 충격받았습니다. 그래서 자신에게 무슨 일이 일어나고 있는지 걱정하던 도치씨는 고슴도치 전문 병원 앞으로 발걸음을 하게 되었습니다.' },
  { t: '거절하세요!', a: '코끼리 의사에게 진단을 듣고 놀란 도치씨', b: '진단 결과 의사 선생님이 말하시길 “고슴도치는 각자의 고유의 냄새가 있습니다만 도치씨는 냄새가 없습니다. 평소에 자기표현의 부족이나 거절 못하는 성격 때문에 자신의 의사가 사라져 이런 병에 걸린 거예요. 그러니 자기 의사 표현과 거절하는 법만 깨우치시면 해결되는 병입니다.”' },
  { t: '미안해 못할 것 같아', a: '쳇바퀴에 기대어 차를 마시며 부탁을 거절하는 도치씨', b: '병원의 진단을 듣고 충격받은 도치씨는 자신을 위해 하나씩 거절하기 시작했습니다. 그러자 매번 자신보다 남들을 우선시했던 도치씨에게 여유가 찾아왔습니다. 무리하게 부탁을 들어주는 대신 자신이 도울 수 있을 만큼 도와주고 자신을 위한 거절을 하니 여유를 즐길 수 있었습니다.' },
  { t: '나 먼저 가볼게!', a: '잔치 자리에서 먼저 가겠다고 손을 흔드는 도치씨', b: '7월이 다가오자 어김없이 종강 파티가 시작되었습니다. 모두가 시험이 끝나 하하호호 즐거운 분위기가 이어졌습니다. 하지만 도치씨는 자신의 일을 하기 위해 일찍 떠나야 했죠. 전에는 분위기를 자신이 망칠까 두려워서 말하지 못했지만 지금의 도치씨는 당당하게 말할 수 있었습니다.' },
  { t: '이게 어디서 나는 냄새지?', a: '빈 노란 종이 위에 글만 적힌 장', b: '자신을 위한 거절과 의사 표현을 꾸준히 훈련했던 도치씨에게 어느 날 냄새가 나타났습니다. “이게 어디서 나는 냄새지?”' },
  { t: '나였어!', a: '가시 자리에 꽃이 활짝 핀 도치씨', b: '뒤를 돌아보니 도치씨는 깜짝 놀랐습니다. 자신의 가시에서 꽃이 피어나고 있었습니다. 기분 좋은 꽃향기는 바로 도치씨에게서 났던 것이었습니다. 착한아이증후군에서 벗어난 도치씨는 세상 누구보다 매력적인 모습으로 변해 있었습니다.' },
  { t: '멋있는걸?!', a: '초록 날개를 펼친 도치씨와 반기는 친구들', b: '다른 사람의 눈치만 살폈던 도치씨는 이제 누구보다 당당하고 자유로운 모습으로 변했습니다. 주변 친구들은 도치씨의 당당하고 멋진 모습을 좋아하며 함께 있고 싶어 했어요. 새처럼 자유로운 도치씨에겐 시원한 나무의 향기가 났답니다.' },
  { t: '분명 누구보다 멋질 거야', a: '소라를 입은 도치씨가 코끼리, 여우, 도시, 곰과 나란히 서 있다', b: '너도 너만의 향기를 찾아봐. 많은 시행착오 끝에 도치씨는 이제 견고해졌습니다. 더 이상 다른 사람에게 휘둘리지 않았어요. 자신이 아파했던 시간만큼 남들을 돌아볼 줄 알았고 그만큼 자신을 돌아보고 훈련해서 다른 동물 친구들을 능히 도울 수 있는 영향력 있는 친구가 되었습니다.' }
];
/* 그림 목록 */
$('#list').innerHTML = P.map((p, i) => `<li><button type="button" data-see="${i + 1}"><img src="assets/art/s${i + 1}.webp" width="1000" height="707" alt="${p.a}"${i > 1 ? ' loading="lazy"' : ''}><span><i>${i + 1}</i>${p.t}</span></button></li>`).join('');
/* 크게 보기 */
const V = $('#view'), I = $('#big'), R = $('#room'); let at = 1, from;
const ahead = k => { if (P[k - 1]) new Image().src = `assets/art/g${k}.webp`; };
const full = on => { const r = I.getBoundingClientRect(); R.classList.toggle('full', on); $('#zoom').textContent = on ? '화면에 맞추기' : '더 크게 보기'; $('#zoom').setAttribute('aria-pressed', on); return r; };
const show = k => { at = Math.min(14, Math.max(1, k)); const p = P[at - 1]; full(false); I.src = `assets/art/s${at}.webp`; I.alt = p.a; const n = at, h = new Image(); h.onload = () => { if (at === n) I.src = h.src; }; h.src = `assets/art/g${at}.webp`; $('#vt').textContent = p.t; $('#vb').textContent = p.b; $('#vn').textContent = at + ' / 14'; $('#vp').disabled = at === 1; $('#vx').disabled = at === 14; $('#say').scrollTop = 0; ahead(at + 1); ahead(at - 1); };
const see = (k, el) => { from = el; show(k); if (!V.open) V.showModal(); window.COVERED = true; document.documentElement.classList.add('stop'); };
V.addEventListener('close', () => { window.COVERED = false; document.documentElement.classList.remove('stop'); window.BOOK && BOOK.wake(); from && from.focus({ preventScroll: true }); });
document.addEventListener('click', e => { const b = e.target.closest('[data-see]'); if (b) see(+b.dataset.see, b); });
$('#vp').onclick = () => show(at - 1); $('#vx').onclick = () => show(at + 1); $('#vc').onclick = () => V.close();
V.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); } });
/* 누른 자리가 가운데로 오게 키운다 */
const grow = (x = .5, y = .5) => { const on = !R.classList.contains('full'); full(on); if (on) { R.scrollLeft = x * R.scrollWidth - R.clientWidth / 2; R.scrollTop = y * R.scrollHeight - R.clientHeight / 2; } };
$('#zoom').onclick = () => grow();
let pan, moved, sx;
I.addEventListener('pointerdown', e => { moved = 0; sx = e.clientX; if (e.pointerType === 'mouse' && R.classList.contains('full')) { pan = [e.clientX, e.clientY, R.scrollLeft, R.scrollTop]; I.setPointerCapture(e.pointerId); } });
I.addEventListener('pointermove', e => { if (!pan) return; moved = Math.max(moved, Math.hypot(e.clientX - pan[0], e.clientY - pan[1])); R.scrollLeft = pan[2] - e.clientX + pan[0]; R.scrollTop = pan[3] - e.clientY + pan[1]; });
I.addEventListener('pointerup', e => { pan = null; if (e.pointerType === 'touch' && !R.classList.contains('full') && Math.abs(e.clientX - sx) > 40) { moved = 99; show(at + (e.clientX < sx ? 1 : -1)); } });
I.addEventListener('click', e => { if (moved > 6) return; const r = I.getBoundingClientRect(); grow((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
/* 3D 책 */
const TONE = ['#cfe6df', '#fbd3d0', '#cfe2f5', '#fff0c9', '#e2ecce', '#ffdcd6', '#cfe2f5', '#fff0c9', '#fbd3d0', '#ffe5d3', '#cfe2f5', '#e2ecce', '#fbd3d0', '#e2ecce', '#cfe2f5', '#fff0c9'];
const TURN = { free: ['cover', '앞표지 보기'], cover: ['spine', '책등 보기'], spine: ['back', '뒤표지 보기'], back: ['free', '책 눕히기'], read: ['cover', '앞표지 보기'] };
const sync = s => { document.body.style.setProperty('--tone', TONE[s.n] || TONE[0]); $('#prev').disabled = !s.n; $('#next').disabled = s.n === s.last; $('#openit').textContent = s.n ? '책 덮기' : '책 펼치기'; $('#now').textContent = s.page > 0 ? `${s.page} / 14` : ''; const t = $('#turn'); if (s.page > 0) { t.textContent = '이 그림 크게 보기'; t.dataset.see = s.page; } else { delete t.dataset.see; t.textContent = TURN[s.where][1]; } t.onclick = s.page > 0 ? null : () => window.BOOK && BOOK.view(TURN[s.where][0]); };
Dochi.createBook({ canvas: $('#book'), onState: sync }).then(b => { window.BOOK = b; $('#prev').onclick = b.prev; $('#next').onclick = b.next; $('#openit').onclick = () => b.go(b.n ? 0 : 1); $('#book').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); b.next(); } if (e.key === 'ArrowLeft') { e.preventDefault(); b.prev(); } }); document.body.classList.add('ready'); })
  .catch(e => { console.error(e); const p = document.createElement('p'); p.className = 'oops'; p.textContent = '이 기기에서는 3D 책을 열 수 없어요. 아래에서 그림 14장을 모두 볼 수 있습니다.'; $('#book').replaceWith(p); });
})();
