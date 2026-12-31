/* 그림책 첫 화면: 밤의 물가 → 피어나는 밤 → 정오 → 무늬. 스크롤 한 번에 한 장면씩 저절로 넘어간다 */
(() => {
const $ = s => document.querySelector(s), stage = $('#stage'), cv = $('#scene'), caps = [...document.querySelectorAll('.cap')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, STOP = [0, 1.52, 2.25, 4.4];
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t, gmix = (a, b, t) => a * Math.pow(b / a, t);
const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
let W, H, D, land, p = 0;

const FS = `#version 300 es
precision highp float; out vec4 o;
uniform vec2 R; uniform float D,T,seed,lift,mRev,noon,sc4,paint,lot,tiA,port,dive; uniform vec4 w0,k1,disc,f4,box,rp[6]; uniform vec2 a4; uniform float vA,vO; uniform vec4 vm; uniform vec2 vs;
uniform sampler2D tW,tT,tN,tD,t4,tM,tL,tV;
const vec2 I=vec2(2000.,1123.),RP=vec2(892.,806.); const vec3 NAVY=vec3(.071,.075,.122),NB=vec3(.098,.106,.165),DB=vec3(.968,.866,.651);
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float FA=1.;
// 나비 날갯짓: 몸통을 축으로 날개만 접었다 편다
vec2 flap(vec2 q,vec2 c,float r,float a,float ph){vec2 d=q-c;float l=length(d);if(l>r)return q;mat2 m=rot(-a);vec2 e=m*d;float s=1.-FA*(.13-.13*cos(T*(3.1+ph*.4)+ph*2.));e.x/=mix(s,1.,smoothstep(.72,1.,l/r));return c+transpose(m)*e;}

vec3 discC(sampler2D s,vec2 v,vec3 bg,float g){float r=length(v);
 if(r<141.)v=rot(lot)*v;
 v=flap(v,vec2(-413.,-277.),150.,.35,0.);v=flap(v,vec2(382.,-305.),140.,.3,1.);v=flap(v,vec2(-435.,3.),60.,-.2,2.);v=flap(v,vec2(440.,68.),66.,.3,3.);v=flap(v,vec2(-363.,318.),130.,.4,4.);v=flap(v,vec2(259.,398.),70.,.3,5.);
 vec3 c=texture(s,v/1880.+.5).rgb;return mix(c,bg+(g-.5)*.05,smoothstep(870.,925.,r));}
void main(){vec2 px=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D,p=px;float g=h1(floor(px*1.4)+3.),glow=0.;
 for(int i=0;i<6;i++){float a=rp[i].z;if(a>3.)continue;vec2 d=p-rp[i].xy;d.y*=rp[i].w;float l=length(d)+.001,f=a*330.,b=exp(-pow((l-f)/70.,2.))*exp(-a*1.25);vec2 n=d/l;n.y/=rp[i].w;p+=n*sin((l-f)*.075)*b*13.;glow+=b*smoothstep(.55,1.,cos((l-f)*.075))*.2;}
 vec3 col=NAVY,film=vec3(0.);float fa=0.;
 if(vA>0.){vec2 q=(px*vm.x+vm.yz)/vs,k=min(q,1.-q)*vs;film=texture(tV,clamp(q,vec2(.002),vec2(.998))).rgb;fa=vO<0.?vA:vA*mix(1.,smoothstep(2.,26.,min(k.x,k.y)),vO);if(fa>=1.){o=vec4(film,1.);return;}}
 if(mRev<1.){
  vec2 q=(p-w0.xy)/w0.zw+RP;
  float wa=smoothstep(0.,40.,q.y-mix(540.,700.,smoothstep(240.,420.,q.x)))*smoothstep(0.,60.,(1850.-q.x)*.57+(860.-q.y)+10.);
  vec2 e=(q-RP)*vec2(1.,3.3);float l=length(e);
  q.x+=wa*(sin(q.y*.055+T*1.1)*2.6+sin(q.y*.021-T*.7)*3.);
  q+=wa*normalize(e+.01)*vec2(1.,.3)*sin(l*.05-T*2.1)*exp(-l/360.)*(5.+14.*dive);
  
  vec2 uv=q/I;col=texture(tW,vec2(uv.x,uv.y)).rgb;
  float tw=smoothstep(.45,.75,lum(col))*wa;col+=tw*.25*sin(T*2.+q.x*.05)*vec3(1.,.8,.7);
  float out1=max(smoothstep(960.,1123.,q.y)*port,smoothstep(1123.,1420.,q.y));col=mix(col,NAVY+(g-.5)*.05,out1);
  // 제목: 물결에 일렁이는 글자
  if(tiA>0.){vec2 b=p;b.x+=(sin(b.y*.016+T*.9)*2.6+sin(b.y*.041-T*.7)*.7)*(1.+dive*14.);b.y+=sin(b.x*.02+T*.8)*2.*(1.+dive*14.);
   vec2 t=(b-box.xy)/box.zw;
   if(t.x>0.&&t.y>0.&&t.x<1.&&t.y<1.){vec3 tl=texture(tL,t).rgb;float al=smoothstep(.3,.6,tl.r);col=mix(col,vec3(.03,.035,.08),tl.b*.6*tiA);col=mix(col,vec3(1.),al*tiA);}}
  // 흰 호랑이
  vec2 t1=(p-k1.xy)/k1.z+RP;vec2 pw=(t1-vec2(890.,735.))/vec2(125.,150.);float w=exp(-dot(pw,pw)*1.1);t1.y+=lift*w;
  t1.y+=sin(T*1.25)*1.8*smoothstep(1000.,1500.,t1.x);
  vec2 u1=t1/I;if(u1.y<1.&&u1.y>0.&&u1.x<1.&&u1.x>0.){vec4 c=texture(tT,u1);col=mix(col,c.rgb,c.a*(1.-smoothstep(.55,.95,dive)));}
  col+=glow*vec3(.55,.75,.85);
 }
 if(mRev>0.){
  vec2 v=(p-disc.xy)/disc.z;float r=length(v),an=atan(v.y,v.x);
  float en=mRev*1.25*length(R)/disc.z,wob=(vn(vec2(an*3.+9.,T*.3))-.5)*70.+sin(r*.06-T*3.)*10.;float m=smoothstep(-60.,60.,en-r-60.+wob);
  v+=normalize(v+.01)*sin(r*.05-T*3.)*16.*(1.-smoothstep(.5,1.,mRev));
  v=rot(-disc.w)*v;vec3 n=NB,c;
  float sp=pow(abs(fract(an*12./6.2832+.25)-.5)*2.,1.6),fr=noon*3600.*(.74+.26*sp)+(vn(vec2(an*14.,3.))-.5)*50.*noon-10.,nm=noon<=0.?0.:noon>=1.?1.:smoothstep(-9.,9.,fr-r);
  c=vec3(0.);if(nm<1.)c+=discC(tN,v,NB,g)*(1.-nm);if(nm>0.)c+=discC(tD,v,DB,g)*nm;
  if(noon>0.&&noon<1.){float k=(fr-r);c=mix(c,vec3(.98,.62,.15),exp(-pow(k/38.,2.))*.9);c=mix(c,vec3(.92,.33,.14),exp(-pow((k+24.)/15.,2.))*.85);}
  c+=glow*.8;col=mix(col,c,m);
 }
 if(sc4>0.){
  vec2 q=(p-f4.xy)/f4.z+a4;vec2 q0=q;FA=smoothstep(0.,.7,paint);
  q=flap(q,vec2(322.,128.),95.,.2,0.);q=flap(q,vec2(1128.,380.),88.,.3,1.);q=flap(q,vec2(1428.,770.),90.,.35,2.);q=flap(q,vec2(1514.,838.),76.,.3,3.);
  float tl=FA*smoothstep(1330.,1760.,q.x)*smoothstep(560.,650.,q.y)*(1.-smoothstep(985.,1070.,q.y));q.y+=tl*sin(T*1.15-q.x*.003)*11.;q.x+=tl*sin(T*.9+1.)*7.;
  vec2 uv=q/I;vec3 c=texture(t4,uv).rgb;vec4 d=texture(tM,uv);
  // 무늬가 없을 때는 선만 남은 흰 호랑이
  float L=lum(c),B=lum(textureLod(t4,uv,3.2).rgb),S=lum(textureLod(t4,uv,6.).rgb);
  vec3 wh=mix(vec3(.985,.965,.925)-(.62-S)*.16,vec3(.30,.27,.36),smoothstep(.05,.30,B-L)*.72)+(g-.5)*.035;
  float lt=seed*(1.-smoothstep(56.,66.,length((q-vec2(845.,156.))*vec2(1.,.96))));
  float ph=paint*1.35-(d.g+(vn(q*.018)-.5)*.16+(vn(q*.09)-.5)*.05),on=max(smoothstep(0.,.045,ph),lt);if(paint<=0.)on=lt;if(paint>=1.)on=1.;
  vec3 k=mix(wh,c,on);float ed=(1.-lt)*exp(-pow((ph-.01)/.026,2.))*step(.001,paint)*step(paint,.999);k=mix(k,vec3(1.,.72,.2)+step(.9,g)*.3,ed*.95);
  c=mix(c,k,smoothstep(.35,.65,d.r));
  c=mix(c,DB+(g-.5)*.05,max(port*smoothstep(1000.,1118.,q0.y),smoothstep(1121.,1123.,q0.y)));c=mix(c,vec3(.975,.80,.45)+(g-.5)*.05,1.-smoothstep(-34.,14.,q0.y));c+=glow*.5;
  float r=length(p-f4.xy)/f4.z,en=sc4*2500.*(1.+(vn(vec2(atan(p.y-f4.y,p.x-f4.x)*6.,2.))-.5)*.25);col=mix(col,c,sc4>=1.?1.:smoothstep(0.,70.,en-r));
 }
 // 힉스필드로 만든 영상의 한 장면(스크롤 위치에 맞춘 그림)
 if(fa>0.)col=mix(col,film,fa);
 o=vec4(col,1.);}`;

let U = {}, ready = {};
function initGL() {
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); return false; }
  gl.useProgram(pr); gl.bindVertexArray(gl.createVertexArray());
  U = new Proxy({}, { get: (t, k) => t[k] ??= gl.getUniformLocation(pr, k) });
  ['tW', 'tT', 'tN', 'tD', 't4', 'tM', 'tL', 'tV'].forEach((n, i) => { gl.uniform1i(U[n], i); put(i, null, n === 'tN' || n === 'tW' ? [18, 19, 31, 255] : n === 'tD' || n === 't4' ? [247, 221, 166, 255] : [0, 0, 0, 0]); });
  return true;
}
const texs = [];
function put(i, src, px) {
  gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, texs[i] ??= gl.createTexture());
  if (src) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); } else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(px));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, src ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
}
const SLOT = { water1: 0, tiger1: 1, night: 2, noon: 3, tiger4: 4, data4: 5 };
window.onArt = async n => { const im = new Image(); im.src = ART[n]; try { await im.decode(); } catch (e) { return; } if (gl && U.R) put(SLOT[n], im); else flat(n, im); ready[n] = true; if (n === 'data4' && gl && U.R) { gl.viewport(0, 0, 4, 4); draw(3.6, '', 0, 0, 0); gl.viewport(0, 0, cv.width, cv.height); draw(p, '', 0, 0, 1); } if (ready.water1 && ready.tiger1 && ready.night) askClips(); document.documentElement.classList.toggle('art1', !!(ready.water1 && ready.tiger1)); };

// 장면 사이의 영상: 1→2(a), 2→3(b). 한 번 넘기면 처음부터 끝까지 재생된다. 받기 전이거나 재생할 수 없으면 원래 장면 전환이 대신 보인다
// key: [영상의 어디쯤, 그림이 맞춰질 정도], rate: [어디까지, 재생 속도]
const FILM = { a: { key: [[0, 0], [.74, .86], [1, 1]], rate: [[.74, 1.2], [2, 1.5]] }, b: { key: [[0, 0], [.33, .18], [.84, .88], [1, 1]], rate: [[.3, 1.8], [.84, 1.1], [2, 1.4]] }, c: { key: [[0, 0], [1, 1]], rate: [[.42, 1.6], [2, 1.35]] } };
const fetchFilm = k => { const e = document.createElement('script'); e.async = true; e.src = `assets/story/film_${land ? 'pc' : 'ph'}_${k}.js`; document.head.append(e); };
window.onFilm = async (n, src) => { const [o, k] = n.split('_'), f = FILM[k], file = await (await fetch('data:video/mp4;base64,' + src)).blob();
  const v = document.createElement('video'); v.muted = v.playsInline = true; v.preload = 'auto'; v.onloadeddata = () => f.ok = true; v.onerror = () => f.ok = false; v.src = URL.createObjectURL(file); f.v = v; f.land = o === 'pc'; v.load(); const nx = { a: 'b', b: 'c' }[k]; if (nx) fetchFilm(nx); };
let asked; const askClips = () => { if (asked || calm || !gl || !U.R) return; asked = 1; fetchFilm('a'); };
const warp = (K, x) => { for (let i = 1; i < K.length; i++) if (x <= K[i][0]) { const [a, b] = K[i - 1], [c, d] = K[i]; return b + (d - b) * (x - a) / (c - a); } return 1; };
let seen = -1; const grab = v => { if (v.readyState < 2 || v.currentTime === seen) return; seen = v.currentTime; gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, texs[7]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); };

// WebGL이 없는 기기: 그림을 겹쳐 두고 서서히 바꾼다
const flats = {}; function flat(n, im) { if (n === 'data4') return; im.className = 'flat'; im.alt = ''; flats[n] = im; stage.querySelector('.pin').insertBefore(im, stage.querySelector('.caps')); Object.keys(SLOT).forEach(k => flats[k] && flats[k].parentNode.insertBefore(flats[k], stage.querySelector('.caps'))); }

// 제목 글자 그림
let box = [0, 0, 1, 1];
async function title() {
  try { await document.fonts.load('100px Dojang', '무늬어흥!'); } catch (e) {}
  const c = document.createElement('canvas'), x = c.getContext('2d'), k = Math.min(2, D), pad = 24; let w, h, s, at;
  // 세로 화면이 아니면 두 줄로 세워 쓴다: 둘째 줄은 한 칸 내려서 시작
  if (land) { s = Math.min((H * .84 - pad * 2) / 4.1, (W * .235 - pad * 2) / 2.12); w = s * 2.12 + pad * 2; h = s * 4.1 + pad * 2;
    at = [...'무늬무늬'].map((t, i) => [t, .52, .52 + i * 1.02]).concat([...'어흥!'].map((t, i) => [t, 1.6, 1.54 + i * 1.02])); box = [Math.max(10, W * .028), (H - h) / 2 + 18, w, h]; }
  else { const low = H * .545, room = caps[0].querySelector('.say').getBoundingClientRect().top - stage.getBoundingClientRect().top - low - 8, two = Math.min((Math.min(room, H * .2) - pad) / 2.1, (W * .94 - pad) / 4.1), one = Math.min(room - pad, (W * .96 - pad) / 7.2), row = one > two; s = Math.max(20, row ? one : two); w = s * (row ? 7.2 : 4.1) + pad; h = s * (row ? 1 : 2.1) + pad;
    at = [...'무늬무늬'].map((t, i) => [t, .52 + i * 1.02, .52]).concat([...'어흥!'].map((t, i) => row ? [t, 4.86 + i * .98, .52] : [t, 1.62 + i * 1.0, 1.56])); box = [(W - w) / 2, low + Math.max(0, (room - h) / 2), w, h]; }
  c.width = w * k; c.height = h * k; x.fillRect(0, 0, w * k, h * k); x.scale(k, k); x.lineJoin = x.lineCap = 'round'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `${s}px Dojang,Orbit,sans-serif`; 
  const o = land ? pad : pad / 2, tilt = [-.02, .015, .012, -.02, -.012, .02, .03]; at.forEach(([t, a, b], i) => { x.save(); x.translate(o + a * s, o + b * s); x.rotate(tilt[i]); x.scale(1 + tilt[(i + 3) % 7], 1 + tilt[(i + 5) % 7]); x.globalCompositeOperation = 'lighter'; x.strokeStyle = '#00f'; x.filter = `blur(${s * .06 * k}px)`; x.lineWidth = s * .12; x.strokeText(t, 0, 0); x.filter = 'none'; x.lineWidth = s * .022; x.fillStyle = x.strokeStyle = '#f00'; x.fillText(t, 0, 0); x.strokeText(t, 0, 0); x.restore(); });
  put(6, c);
}
function size() {
  const pin = stage.querySelector('.pin'); W = pin.clientWidth; H = pin.clientHeight; land = W / H > .85; D = Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75);
  if (W * H * D * D > 5.2e6) D = Math.sqrt(5.2e6 / W / H); cv.width = Math.round(W * D); cv.height = Math.round(H * D);
  document.documentElement.classList.toggle('port', !land); if (gl && U.R) { gl.viewport(0, 0, cv.width, cv.height); title(); }
}
const rip = Array.from({ length: 6 }, () => [0, 0, 9, 1]); let ri = 0; const ripple = (x, y, e) => { rip[ri] = [x, y, 0, e]; ri = (ri + 1) % 6; };
let mx = 0, my = 0, tx = 0, ty = 0, last = 0, T = 0, cyc = 3.4;
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; } });
stage.addEventListener('pointerdown', e => { if (!e.target.closest('a')) ripple(e.clientX, e.clientY, p < .5 ? 2.4 : 1); });

function layout() {
  // 그림 좌표(가로 2000) → 화면
  const k = land ? Math.max(W / 2000, H / 1123) * 1.035 : H * .74 / 1123, ox = land ? cl(W / 2 - 1000 * k, W - 2000 * k, 0) : W / 2 - 1065 * k, oy = land ? (H - 1123 * k) / 2 : 0;
  return { k, ox, oy };
}
const geo = (W, H, land) => { const k = land ? Math.max(W / 2000, H / 1123) * 1.035 : H * .74 / 1123, ox = land ? cl(W / 2 - 1000 * k, W - 2000 * k, 0) : W / 2 - 1065 * k, oy = land ? (H - 1123 * k) / 2 : 0;
  return { k, x: ox + 892 * k, y: oy + 806 * k, cx: land ? W * .635 : W / 2, cy: land ? H / 2 : H * .4, r: land ? H * .485 : W * .5, tk: land ? k : H * .74 / 1123, tx: land ? ox : W / 2 - 770 * H * .74 / 1123, ty: land ? oy : H * .055 }; };
function clipMap(k, t) { const w = land ? 1920 : 540, h = land ? 1080 : 960, A = geo(w, h, land), B = geo(W, H, land), at = (m, ax, ay, bx, by) => [m, bx - ax * m, by - ay * m];
  const s = at(A.k / B.k, B.x, B.y, A.x, A.y), c = at(1 / Math.max(W / w, H / h), B.cx, B.cy, A.cx, A.cy), e = at(A.r / B.r, B.cx, B.cy, A.cx, A.cy), g = at(A.tk / B.tk, B.tx + mx * -8, B.ty + my * -6, A.tx, A.ty), i = ss(0, .22, t), o = ss(.7, .92, t), f = k === 'a' ? s : e;
  if (k === 'c') { const y = ss(0, .16, t), z = ss(.3, .55, t); return [0, 1, 2].map(j => mix(mix(e[j], c[j], y), g[j], z)).concat(w, h); }
  return [0, 1, 2].map(j => mix(mix(f[j], c[j], i), e[j], o)).concat(w, h); }
function draw(p, vk, vt, va, ti) {
  const { k, ox, oy } = layout(), a = ss(0, 1, p), pt = land ? 0 : 1, RX = 892, RY = 806;
  const cx = land ? mix(W * .5, W * .635, ss(.5, 1.1, p)) : W / 2, cy = land ? H / 2 : H * .4, far = mx * -10, fy = my * -7;
  const dx = mix(ox + RX * k, cx, a) + far, dy = mix(oy + RY * k, cy, a) + fy, wk = k * mix(1, 1.7, a);
  const whole = land ? H * .485 / 830 : W * .5 / 830, L = Math.min(W, H) * .17, kd = gmix(gmix(whole * 2.1, whole, ss(.6, 1.55, p)), L / 128, ss(2.4, 3.02, p));
  const c4 = ss(2.4, 3.0, p), lx = mix(cx, W / 2, c4), Y4 = Math.min(H * .46, 156 * L / 60), ly = mix(cy, Y4, c4), b = ss(3.05, 3.75, p);
  const k4e = land ? k : H * .74 / 1123, ox4 = land ? ox : W / 2 - 770 * k4e, oy4 = land ? oy : H * .055, k4 = gmix(L / 60, k4e, b), AX = 845, AY = 156;
  gl.uniform2f(U.R, W, H); const u = (n, v) => gl.uniform1f(U[n], v);
  u('D', D); u('T', T); u('port', pt); u('dive', a); u('lift', lift); u('mRev', ss(.5, 1.12, p)); u('noon', cl((p - 1.62) / .45)); u('sc4', cl((p - 2.94) / .3)); u('paint', brush ?? cl((p - 3.42) / .72)); u('vO', vk === 'c' ? ss(.3, .42, vt) : -1); u('seed', 1 - ss(3.04, 3.34, p)); u('lot', -T * .12 - p * 1.2); u('tiA', ti * (1 - ss(.12, .6, p)) * (ready.water1 ? 1 : 0));
  gl.uniform4f(U.w0, dx, dy, wk, wk * mix(1, 3.2, a)); gl.uniform4f(U.k1, mix(ox + RX * k, cx + W * .1, a) + mx * 9, mix(oy + RY * k, -H * .25, a) + my * 6, k * mix(1, 1.45, a), 0);
  gl.uniform4f(U.disc, lx + mx * -6 * (1 - c4), ly + my * -5 * (1 - c4), kd, -Math.PI * (1 - ss(.55, 2.7, p))); gl.uniform4f(U.f4, mix(W / 2, ox4 + AX * k4e, b) + mx * -8 * b, AY * k4 + mix(Y4 - AY * L / 60, oy4, b) + my * -6 * b, k4, 0); gl.uniform2f(U.a4, AX, AY);
  u('vA', va); if (va > 0) { const m = clipMap(vk, cl(vt)); gl.uniform4f(U.vm, m[0], m[1], m[2], 0); gl.uniform2f(U.vs, m[3], m[4]); } gl.uniform4f(U.box, ...box); gl.uniform4fv(U['rp[0]'], rip.flat()); gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (land) { stage.style.setProperty('--ex', (ox4 + 1215 * k4e) + 'px'); stage.style.setProperty('--ey', (oy4 + 330 * k4e) + 'px'); stage.style.setProperty('--ew', 720 * k4e + 'px'); }
}
const lift = 0; let brush = null;

// 장면 넘기기: at = 지금 장면, play = 넘어가는 중
let at = 0, play = null, say = 0, idle = 0; const cap = caps.map(() => 0), TIME = [3.4, 2.8, 5.2];
function go(i) {
  if (play || i < 0 || i > 3 || i === at) return; say = -1; window.SND && SND.scene(i);
  if (calm) { at = say = i; p = STOP[i]; return; }
  const f = i === at + 1 && FILM['abc'[at]]; play = { a: at, b: i, t: 0, out: 0, dur: i > at ? TIME[at] : 1.7 };
  if (f && f.ok && f.land === land && gl && U.R) { play.f = f; play.k = 'abc'[at]; if (play.k === 'c') brush = 0; play.still = 0; seen = -1; grab(f.v); f.v.play().catch(() => drop()); }
}
const drop = () => { if (play && play.f) { play.f.v.pause(); play.f = null; play.t = 0; brush = null; } };
const done = () => { if (play.f) { play.f.v.pause(); play.f.v.currentTime = 0; } at = say = play.b; p = STOP[at]; play = null; brush = null; idle = performance.now(); };
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; const on = scrollY < H && !window.COVERED; let va = 0, vt = 0, vk = '', ti = 1;
  if (play && !on) done();
  if (on) {
    if (play) { play.t += dt; const f = play.f;
      if (f) { const v = f.v, x = v.currentTime / v.duration || 0; if (x === play.x) play.still += dt; else play.still = 0; play.x = x; v.playbackRate = f.rate.find(r => x < r[0])[1];
        if (play.still > 1 && !v.ended) drop(); else { grab(v); vk = play.k; vt = warp(f.key, x); const c = vk === 'c'; if (v.ended || x > .95) { play.out += dt; if (c) { brush = Math.min(1, play.out / 2.3); brush = mix(brush, ss(0, 1, brush), .6); } if (!c || play.out > .9) say = play.b; }
          va = ss(0, .4, play.t) * (1 - ss(0, .6, play.out)); ti = 1 - ss(0, .35, play.t); p = STOP[play.t < .45 ? play.a : play.b]; if (play.out > (c ? 2.3 : .6)) done(); } }
      else { const u = cl(play.t / play.dur); p = mix(STOP[play.a], STOP[play.b], .5 - Math.cos(u * Math.PI) / 2); if (u > .86) say = play.b; if (u >= 1) done(); } }
    if (!calm) { T += dt; mx += (tx - mx) * dt * 4; my += (ty - my) * dt * 4;
      // 발끝에서 물결이 조용히 퍼진다
      cyc += dt; if (cyc > 4.6) { cyc = 0; if (p < .45 && ready.tiger1) { const l = layout(); ripple(l.ox + 892 * l.k, l.oy + 806 * l.k, 3.3); } } }
    rip.forEach(r => r[2] += dt);
    if (gl && U.R) draw(p, vk, vt, va, ti); else { const o = { water1: 1, tiger1: 1 - ss(.6, 1, p), night: ss(.6, 1, p), noon: ss(1.7, 2.2, p), tiger4: ss(3, 3.4, p) }; for (const n in flats) flats[n].style.opacity = o[n]; }
    caps.forEach((c, i) => { const v = cap[i] = calm ? +(say === i) : cl(cap[i] + (say === i ? dt / .6 : -dt / .3)); c.style.opacity = v; c.style.visibility = v < .01 ? 'hidden' : 'visible'; });
  }
  requestAnimationFrame(frame);
}
// 휠, 손가락, 키보드 모두 한 번에 한 장면. 마지막 장면에서 더 내리면 작품으로 이어진다
const can = d => scrollY <= 2 && (play || (d > 0 ? at < 3 : at > 0)), rested = () => performance.now() - idle > 350; let acc = 0, wt = 0;
addEventListener('scroll', () => { if (scrollY > 2) idle = performance.now(); }, { passive: true });
addEventListener('wheel', e => { if (e.ctrlKey || !e.deltaY || $('#big').open || !can(e.deltaY)) return; e.preventDefault(); const n = performance.now(); if (n - wt > 200 || acc * e.deltaY < 0) acc = 0; wt = n; acc += e.deltaY * (e.deltaMode ? 30 : 1);
  if (!play && rested() && Math.abs(acc) >= 12) { go(at + Math.sign(acc)); acc = 0; } }, { passive: false });
let y0 = null, moved; addEventListener('touchstart', e => { y0 = e.touches.length === 1 && scrollY <= 2 && !$('#big').open ? e.touches[0].clientY : null; moved = false; }, { passive: true });
addEventListener('touchmove', e => { if (y0 === null) return; const d = y0 - e.touches[0].clientY; if (!d || !(moved || can(d))) return; if (e.cancelable) e.preventDefault(); if (!moved && !play && Math.abs(d) > 28) { moved = true; go(at + Math.sign(d)); } }, { passive: false });
addEventListener('keydown', e => { if (e.altKey || e.ctrlKey || e.metaKey || $('#big').open) return; const d = e.key === ' ' ? (e.target.closest('a,button') ? 0 : e.shiftKey ? -1 : 1) : { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key]; if (!d || !can(d)) return; e.preventDefault(); if (!e.repeat) go(at + d); });
// 물결을 눌러도 다음 장면으로 넘어간다
stage.addEventListener('click', e => { if (!e.target.closest('a,button') && !play && scrollY <= 2 && at < 3) go(at + 1); });
if (!gl || !initGL()) { U = {}; document.documentElement.classList.add('nogl'); }
size(); addEventListener('resize', () => { if (Math.abs(stage.querySelector('.pin').clientWidth - W) > 1 || Math.abs(stage.querySelector('.pin').clientHeight - H) > 90) size(); });
Object.keys(SLOT).forEach(n => window.ART && ART[n] && onArt(n)); requestAnimationFrame(frame);
window.STORY = { go, get at() { return at; }, get playing() { return play && (play.f ? 'film' : 'draw'); }, get films() { return ['a', 'b', 'c'].filter(k => FILM[k].ok).join(''); } };

// 그림책 넘기기
const pg = $('.pages'); if (pg) { const no = $('.book-no'), n = pg.children.length, tell = document.querySelectorAll('.tells > div'), at = () => Math.round(pg.scrollLeft / pg.clientWidth), [pv, nx] = document.querySelectorAll('.book-nav button'); let was = -1;
  const show = () => { const i = at(); if (i === was) return; if (was >= 0 && window.SND) SND.page(); was = i; no.textContent = (i + 1) + ' / ' + n; pv.disabled = i <= 0; nx.disabled = i >= n - 1; pg.classList.toggle('end', i === n - 1); tell.forEach((t, k) => { t.classList.toggle('on', (i === n - 1) === !!k); t.setAttribute('aria-hidden', (i === n - 1) !== !!k); }); }, go = d => pg.scrollTo({ left: (at() + d) * pg.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  pv.onclick = () => go(-1); nx.onclick = () => go(1); pg.onclick = e => go(e.clientX > pg.getBoundingClientRect().left + pg.clientWidth * .3 ? (at() === n - 1 ? 1 - n : 1) : -1); pg.addEventListener('scroll', show, { passive: true }); show(); }
// 작품 크게 보기: 화면 전체에 열리고 앞뒤 작품으로 넘어간다
const big = $('#big'), pics = big.querySelector('.all-pics'), set = [...document.querySelectorAll('.tiles button')]; let cur = 0;
// 그림 속 재생 화면 자리에 실제 영상을 얹는다
const vf = big.querySelector('.v-film'); let film; const hush = () => { if (film) film.pause(); film = null; vf.hidden = true; };
const screen = b => { const page = document.createElement('div'), v = document.createElement('video'), go = document.createElement('button'), [l, t, w] = b.dataset.at.split(' '); page.className = 'v-page'; page.append(...pics.children); pics.append(page);
  const box = document.createElement('div'); box.className = 'v-screen'; box.style.cssText = `left:${l}%;top:${t}%;width:${w}%`; Object.assign(v, { src: b.dataset.film + '.mp4', poster: b.dataset.film + '.webp', preload: 'metadata', playsInline: true, volume: .8 }); v.setAttribute('aria-label', $('#big-name').textContent + ' 영상');
  go.type = 'button'; go.className = 'v-go'; go.setAttribute('aria-label', '영상 재생'); go.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#17171f55" stroke="#fff" stroke-width="5"/><path d="M39 29.500 72 50 39 70.500Z" fill="#fff"/></svg>'; box.append(v, go); page.append(box); film = v; vf.hidden = false;
  go.onclick = () => { v.controls = true; box.classList.add('on'); v.play().catch(() => box.classList.remove('on')); v.focus({ preventScroll: true }); }; v.addEventListener('play', () => window.BGM && BGM.hold(true)); v.addEventListener('pause', () => window.BGM && !v.seeking && BGM.hold(false)); v.onended = () => { v.controls = false; box.classList.remove('on'); v.load(); if (document.fullscreenElement) document.exitFullscreen(); }; };
vf.onclick = () => { const x = film && film.parentNode; if (!x) return; x.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); if (film.paused) x.querySelector('.v-go').click(); };
const hero = big.querySelector('.v-hero'), ttl = $('#big-name'), EASE = 'cubic-bezier(.7,0,.2,1)';
// 누른 그림이 그 자리에서 커져 큰 그림이 되고, 제목은 도장처럼 찍히고, 설명이 뒤따른다
const fly = (src, a, b, home, end) => { const g = new Image(); g.src = src; g.className = 'v-fly'; home.append(g); const box = r => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); g.animate([{ ...box(a), borderRadius: home === big ? '12px' : '0px' }, { ...box(b), borderRadius: home === big ? '0px' : '12px' }], { duration: 640, easing: EASE, fill: 'forwards' }).onfinish = () => { end && end(); g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' }).onfinish = () => g.remove(); }; };
const view = (i, from) => { const way = i < cur ? -1 : 1; hush(); big.querySelectorAll('.v-fly').forEach(g => g.remove()); cur = (i + set.length) % set.length; const b = set[cur], m = b.querySelector('img'), urls = b.dataset.all.split('|'), rs = b.dataset.r.split(' ').map(Number), g = b.closest('.set').querySelector('.facts'), tx = c => (b.querySelector(c) || {}).textContent || '';
  // 넓은 배너는 통째로 큰 그림이 되고, 긴 페이지는 윗부분을 먼저 보여준 뒤 아래에서 전체를 잇는다
  const whole = rs[0] > 1.2 || urls.length === 1 && rs[0] > .6, h = Object.assign(new Image(), { src: whole ? urls[0] : m.src, alt: whole ? m.alt : '' }); h.style.aspectRatio = whole ? rs[0] : 16 / 9; hero.replaceChildren(h); hero.classList.toggle('tall', whole && rs[0] < 1.2); hero.classList.toggle('page', !whole && !!b.closest('.joined'));
  pics.classList.toggle('joined', !!b.closest('.joined')); pics.replaceChildren(...urls.slice(whole ? 1 : 0).map(u => Object.assign(new Image(), { src: u, alt: m.alt }))); ttl.textContent = m.alt; big.scrollTop = 0; const kind = big.querySelector('.v-tag'); kind.textContent = b.closest('.set').querySelector('h4').textContent; kind.dataset.kind = kind.textContent; big.querySelector('.v-count').textContent = (cur + 1) + ' / ' + set.length;
  const d = big.querySelector('.deed'), row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); d.innerHTML = g ? g.innerHTML : ''; ['.t-role', '.t-use'].forEach((c, k) => { const e = b.querySelector(c), to = d.querySelectorAll('dd')[k]; if (e && to) to.innerHTML = e.innerHTML; }); if (tx('.t-say')) { dt.textContent = '이야기'; dd.textContent = [tx('.t-say'), tx('.t-how')].filter(Boolean).join(' '); row.append(dt, dd); d.prepend(row); }
  if (b.dataset.trim) b.dataset.trim.split('|').forEach((t, k) => { if (!t) return; const [u, d, w, h] = t.split(',').map(Number); pics.children[k].style.cssText = `aspect-ratio:${w}/${h - u - d};object-fit:cover;object-position:50% ${u / (u + d) * 100}%`; }); if (b.dataset.film) screen(b);
  if (calm) return; const wait = from ? 380 : 120;
  if (from) { const to = h.getBoundingClientRect(); h.style.visibility = 'hidden'; fly(m.src, from, to, big, () => { h.style.visibility = ''; }); } else h.animate([{ clipPath: way > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', translate: way * 60 + 'px 0' }, { clipPath: 'inset(0)', translate: '0 0' }], { duration: 560, easing: EASE });
  const t = m.alt; ttl.setAttribute('aria-label', t); ttl.replaceChildren(...t.split(' ').flatMap((w, k) => { const o = document.createElement('b'); o.append(...[...w].map((c, j) => { const e = document.createElement('i'); e.textContent = c; e.style.setProperty('--i', k * 3 + j); return e; })); return k ? [' ', o] : [o]; })); ttl.style.setProperty('--d', wait + 'ms'); ttl.classList.remove('stamp'); void ttl.offsetWidth; ttl.classList.add('stamp');
  [...d.children, pics].forEach((e, k) => e.animate([{ opacity: 0, translate: '0 46px' }, { opacity: 1, translate: '0 0' }], { duration: 520, delay: wait + 160 + k * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })); };
const shut = () => { const h = hero.firstElementChild, a = h && h.getBoundingClientRect(), m = set[cur].querySelector('img'), near = a && a.bottom > 80 && a.top < innerHeight; big.close(); if (calm || !near) return; const b = m.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return; m.style.visibility = 'hidden'; fly(m.src, a, b, document.body, () => { m.style.visibility = ''; }); };
set.forEach((b, i) => b.onclick = () => { const r = b.querySelector('img').getBoundingClientRect(); big.showModal(); document.documentElement.classList.add('viewing'); view(i, r); }); big.addEventListener('cancel', e => { if (e.target !== big) return; e.preventDefault(); shut(); }); big.addEventListener('close', () => { document.documentElement.classList.remove('viewing'); hush(); pics.replaceChildren(); hero.replaceChildren(); const b = set[cur]; if (!b) return; b.focus({ preventScroll: true }); const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) b.scrollIntoView({ block: 'center', behavior: 'instant' }); });
big.querySelector('.v-x').onclick = shut; { const [a, z] = big.querySelectorAll('.v-nav button'); a.onclick = () => view(cur - 1); z.onclick = () => view(cur + 1); big.addEventListener('keydown', e => { if (e.target.tagName === 'VIDEO') return; if (e.key === 'ArrowLeft') view(cur - 1); if (e.key === 'ArrowRight') view(cur + 1); }); }
})();
/* 작품 구간에서는 위쪽 버튼이 그림을 가리지 않게: 내릴 때 숨기고 올릴 때 보여줌 */
(() => { const r = document.documentElement, w = document.querySelector('#works'); let y0 = scrollY;
  const f = () => { const y = scrollY, a = w.getBoundingClientRect().top < 40; r.classList.toggle('in-works', a); r.classList.toggle('past-intro', y > innerHeight - 40); if (Math.abs(y - y0) > 6) { r.classList.toggle('down', y > y0); y0 = y; } };
  addEventListener('scroll', f, { passive: true }); f(); })();
