/* Auguri 2027: apertura del sito. Il film si vede una volta, poi compare la home.
   Generato da NemeaOS, progetti/brand-identity/codice/biglietti-auguri/crea_apertura.py: non modificare qui.
   Quando parte e quando smette lo decide lo script "auguri" in cima a index.html. */
(() => {
/* Il leone nel buio: gli occhi, la luce che parte dagli occhi e scopre il leone, poi una linea che apre l'anno.
   Fondo nero liscio, nessuna trama. Usato sia per i fotogrammi del biglietto sia per la pagina del sito. */
function creaScena(canvas, sagome, conserva) {
  const gl = canvas.getContext('webgl', { antialias: false, preserveDrawingBuffer: !!conserva });
  if (!gl) return null;
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `
  precision highp float;
  uniform vec2 uRis,uCentro; uniform float uScala;
  uniform float uOcchi;    // 0 chiusi .. 1 aperti
  uniform float uOnda;     // raggio della luce che parte dagli occhi (0..1)
  uniform float uSpegni;   // 0..1: il leone si ritira verso gli occhi
  uniform vec3 uTorcia;    // x,y in unita', z = forza (solo nella pagina)
  uniform float uLinea;    // 0..1 lunghezza della linea
  uniform float uApri;     // 0..1 apertura dell'anno
  uniform float uAnno;     // opacita' dell'anno
  uniform float uRiflesso; // posizione del riflesso, -1..1
  uniform sampler2D uM;
  const float OY=-135.;
  const vec3 ROSSO=vec3(.816,.110,.122);
  vec3 sag(vec2 q){vec2 uv=(q+vec2(540.,390.))/vec2(1080.,780.);vec2 d=step(vec2(0.),uv)*step(uv,vec2(1.));return texture2D(uM,uv).rgb*d.x*d.y;}
  float grana(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){
    vec2 px=vec2(gl_FragCoord.x,uRis.y-gl_FragCoord.y);
    vec2 q=(px-uCentro)/uScala;
    vec3 col=vec3(.0392);
    // --- leone: metallo liscio, la luce si allarga dagli occhi
    float leo=sag(q).g;
    float d=length((q-vec2(0.,OY))*vec2(.80,1.));
    float R=uOnda*760.;
    float luce=smoothstep(R,R-250.,d)*step(.001,uOnda);
    float R2=(1.-uSpegni)*760.;
    luce*=uSpegni<=0.?1.:smoothstep(R2,R2-250.,d);
    float torcia=uTorcia.z*smoothstep(230.,30.,length(q-uTorcia.xy));
    luce=max(luce,torcia);
    float diag=(q.x*.82+q.y*.57)/540.;
    float rifl=exp(-pow((diag-uRiflesso*1.25)/.20,2.));
    float metallo=.60-.13*diag+.36*rifl;
    float fronte=smoothstep(0.,.35,luce)*(1.-smoothstep(.35,.95,luce));   // bordo della luce, appena caldo
    vec3 lc=mix(vec3(metallo)*vec3(.985,.99,1.),vec3(.62,.12,.12),fronte*.55*(1.-uTorcia.z));
    col=mix(col,lc,leo*luce);
    // --- occhi: si aprono e si chiudono restando sulla loro linea
    float ap=max(uOcchi,.001);
    float occ=sag(vec2(q.x,OY+(q.y-OY)/ap)).b*smoothstep(0.,.06,uOcchi);
    vec2 e1=q-vec2(-54.6,OY),e2=q-vec2(54.6,OY);
    float al=exp(-dot(e1,e1)/900.)+exp(-dot(e2,e2)/900.);
    col+=ROSSO*al*.14*uOcchi*(1.-leo*luce);
    col=mix(col,ROSSO*1.08,occ);
    // --- linea di luce e anno
    float meta=uLinea*470.; float ay=abs(q.y-OY);
    float apre=uApri*96.;
    float an=sag(q).r*smoothstep(apre+.7,apre-.7,ay)*step(.001,uApri)*uAnno;
    float r2=exp(-pow((q.x/540.-uRiflesso*1.25)/.24,2.));
    col=mix(col,vec3(.80+.20*r2)*vec3(.985,.99,1.),an);
    float dentro=smoothstep(meta,meta-90.*min(1.,uLinea*3.),abs(q.x));
    float lin=smoothstep(2.1,.9,abs(ay-apre))*dentro*step(.001,uLinea)*(1.-smoothstep(.55,1.,uApri));
    col=mix(col,ROSSO*1.12,lin);
    col+=(grana(px)-.5)*.004*step(.05,col.r-.0392);
    gl_FragColor=vec4(clamp(col,0.,1.),1.);
  }`;
  const prog = gl.createProgram();
  for (const [tipo, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'a');
  const a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, sagome);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const u = {}; for (const n of ['uRis', 'uCentro', 'uScala', 'uOcchi', 'uOnda', 'uSpegni', 'uTorcia', 'uLinea', 'uApri', 'uAnno', 'uRiflesso']) u[n] = gl.getUniformLocation(prog, n);
  return s => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.uRis, canvas.width, canvas.height); gl.uniform2f(u.uCentro, s.cx, s.cy); gl.uniform1f(u.uScala, s.scala);
    gl.uniform3f(u.uTorcia, ...(s.torcia || [0, 0, 0]));
    for (const [n, k] of [['uOcchi', 'occhi'], ['uOnda', 'onda'], ['uSpegni', 'spegni'], ['uLinea', 'linea'], ['uApri', 'apri'], ['uAnno', 'anno'], ['uRiflesso', 'riflesso']]) gl.uniform1f(u[n], s[k] || 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
/* Tempi, in secondi. t=0: occhi gia' aperti, cosi' l'anteprima in chat non e' un quadrato nero. */
const DURATA = 10;
const CHIAVI = {
  occhi:    [[0, 1], [.75, 1], [.84, 0], [.90, 0], [1.02, 1], [4.05, 1], [4.45, .05], [4.6, 0], [9.45, 0], [9.8, 1], [10, 1]],
  onda:     [[0, 0], [1.25, 0], [2.65, 1], [10, 1]],
  spegni:   [[0, 0], [3.35, 0], [4.15, 1], [10, 1]],
  riflesso: [[0, -1], [1.9, -1], [3.5, 1], [3.51, 1], [4.6, 1], [4.61, -1], [5.6, -1], [7.4, 1], [10, 1]],
  linea:    [[0, 0], [4.3, 0], [5.0, 1], [10, 1]],
  apri:     [[0, 0], [5.0, 0], [5.75, 1], [10, 1]],
  anno:     [[0, 1], [8.9, 1], [9.35, 0], [10, 0]],
  testo1:   [[0, 0], [5.6, 0], [6.1, 1], [8.9, 1], [9.35, 0], [10, 0]],
  testo2:   [[0, 0], [6.1, 0], [6.6, 1], [8.9, 1], [9.35, 0], [10, 0]]
};
function valore(k, t) {
  const a = CHIAVI[k];
  for (let i = 1; i < a.length; i++) if (t <= a[i][0]) { const [t0, v0] = a[i - 1], [t1, v1] = a[i], x = (t - t0) / (t1 - t0); return v0 + (v1 - v0) * x * x * (3 - 2 * x); }
  return a[a.length - 1][1];
}
const stato = t => Object.fromEntries(Object.keys(CHIAVI).map(k => [k, valore(k, t)]));

const FINE = 8.7, DISSOLVE = .9, html = document.documentElement;
const immagine = document.currentScript.src.replace(/[^/]*$/, 'auguri-2027.png');
const SALTA = { en: 'Skip', de: 'Überspringen', es: 'Saltar', fr: 'Passer', it: 'Salta' }[html.lang] || 'Skip';
const im = new Image(); im.onload = parti; im.onerror = () => html.classList.remove('auguri'); im.src = immagine;
function parti() {
  if (!html.classList.contains('auguri')) return;            // rete lenta: il sito e' gia' comparso, niente film
  if (!document.body || document.readyState === 'loading') return document.addEventListener('DOMContentLoaded', parti, { once: true });
  const velo = document.createElement('div'); velo.id = 'auguri';
  velo.innerHTML = '<style>#auguri{position:fixed;inset:0;z-index:20;background:#0A0A0A;color:#F5F5F5;text-align:center;font-family:Urbanist,Arial,sans-serif;font-weight:300;line-height:1.2;overflow:hidden}'
    + '#auguri canvas{position:absolute;inset:0;width:100%;height:100%}#auguri p{position:absolute;left:20px;right:20px;opacity:0}'
    + '#auguri .a{letter-spacing:-.01em}#auguri .b{color:#A8AAAD}'
    + '#auguri button{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(clamp(18px,5vh,48px) + env(safe-area-inset-bottom));min-height:44px;padding:0 22px;background:none;border:0;color:#A8AAAD;font:400 16px Urbanist,Arial,sans-serif;cursor:pointer}'
    + '#auguri button:hover,#auguri button:focus-visible{color:#F5F5F5}</style>'
    + '<canvas aria-hidden="true"></canvas><p class="a" lang="en">Happy New Year</p><p class="b" lang="en">Something is taking shape</p><button type="button"></button>';
  const c = velo.querySelector('canvas'), a = velo.querySelector('.a'), b = velo.querySelector('.b'), salta = velo.querySelector('button');
  salta.textContent = SALTA;
  const disegna = creaScena(c, im);
  if (!disegna) return html.classList.remove('auguri');
  const sotto = [...document.body.children].filter(e => !e.inert); for (const e of sotto) e.inert = true;
  document.body.append(velo); window.auguriPartiti = true;
  let geo;
  function misura() {
    const dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    const s = Math.min((W - 40) / 960, (H - 210) / 700, 1), cy = Math.max(H * .47, 340 * s + 20);
    geo = { cx: W / 2 * dpr, cy: cy * dpr, scala: s * dpr };
    const sottoAnno = cy - 135 * s + 63 * s + Math.max(20, 44 * s);
    const g = Math.max(22, Math.min(86 * s, 54));            // l'augurio resta sempre piu' stretto dell'anno
    a.style.fontSize = g + 'px'; b.style.fontSize = Math.max(16, Math.min(50 * s, 24)) + 'px';
    a.style.top = sottoAnno + 'px'; b.style.top = sottoAnno + g * 1.2 + Math.max(10, 50 * s) + 'px';
  }
  misura(); addEventListener('resize', misura);
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let t = calmo ? FINE - 3 : 0, prima = 0, via = 0, finito = false;
  function chiudi() { if (!via) { via = t; html.classList.remove('auguri'); for (const e of sotto) e.inert = false; } }
  salta.addEventListener('click', chiudi);
  addEventListener('keydown', function esc(e) { if (finito) removeEventListener('keydown', esc); else if (e.key === 'Escape') chiudi(); });
  function giro(ora) {
    if (prima) t += Math.min(.25, (ora - prima) / 1000); prima = ora;      // in una scheda nascosta il film aspetta
    if (t >= FINE) chiudi();
    const s = stato(calmo ? 7.4 : via ? Math.min(t, FINE) : t);
    disegna({ ...s, ...geo }); a.style.opacity = s.testo1; b.style.opacity = s.testo2;
    if (via) {
      const x = Math.min(1, (t - via) / DISSOLVE); velo.style.opacity = 1 - x * x * (3 - 2 * x); velo.style.pointerEvents = 'none';
      if (x >= 1) { finito = true; velo.remove(); removeEventListener('resize', misura); return; }
    }
    requestAnimationFrame(giro);
  }
  requestAnimationFrame(giro);
}
})();
