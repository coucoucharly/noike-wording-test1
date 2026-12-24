(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,t=document.querySelector(`.nav-toggle`),n=document.getElementById(`menu`),r=window.matchMedia(`(max-width: 53.75rem)`);if(t&&n){let e=e=>{t.setAttribute(`aria-expanded`,String(e)),n.hidden=!e},i=()=>{r.matches?e(!1):n.hidden=!1};t.addEventListener(`click`,()=>e(t.getAttribute(`aria-expanded`)!==`true`)),n.addEventListener(`click`,t=>{t.target.closest(`a`)&&r.matches&&e(!1)}),document.addEventListener(`keydown`,n=>{n.key===`Escape`&&t.getAttribute(`aria-expanded`)===`true`&&(e(!1),t.focus())}),r.addEventListener(`change`,i),i()}let i=document.querySelectorAll(`[data-reveal]`);if(e||!(`IntersectionObserver`in window))i.forEach(e=>e.classList.add(`is-in`));else{let e=e=>e.querySelector(`.tile__vis, .tri__scales, .guide__grid, .cap__bar, .scale`)||e,t=new Map,n=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(t.get(e.target).classList.add(`is-in`),n.unobserve(e.target))})},{threshold:.6,rootMargin:`0px 0px -10% 0px`});i.forEach(r=>{let i=e(r);t.set(i,r),n.observe(i)})}let a=document.querySelector(`[data-tabs]`);if(a){let e=Array.from(a.querySelectorAll(`[role="tab"]`)),t=e.map(e=>document.getElementById(e.getAttribute(`aria-controls`))),n=(n,r)=>{e.forEach((e,r)=>{let i=r===n;e.setAttribute(`aria-selected`,String(i)),e.tabIndex=i?0:-1,t[r].hidden=!i,i&&(t[r].classList.remove(`is-in`),t[r].offsetWidth,t[r].classList.add(`is-in`))}),r&&e[n].focus()};e.forEach((t,r)=>{t.addEventListener(`click`,()=>n(r,!1)),t.addEventListener(`keydown`,t=>{let i=e.length-1,a=null;(t.key===`ArrowDown`||t.key===`ArrowRight`)&&(a=r===i?0:r+1),(t.key===`ArrowUp`||t.key===`ArrowLeft`)&&(a=r===0?i:r-1),t.key===`Home`&&(a=0),t.key===`End`&&(a=i),a!==null&&(t.preventDefault(),n(a,!0))})})}let o=document.querySelector(`[data-voile]`);if(o&&!e){let e=o.querySelector(`.voile__sticky`),t=!1,n=!1,r=e=>Math.min(1,Math.max(0,e)),i=e=>o.style.setProperty(`--p`,e.toFixed(4)),a=()=>{if(t=!1,n)return;let a=o.getBoundingClientRect(),s=window.innerHeight,c=o.offsetHeight-e.offsetHeight;if(c>8){let t=parseFloat(getComputedStyle(e).top)||0,n=(parseFloat(o.dataset.voileDelay)||0)*s,l=Math.max(c-n,1);i(r((t-a.top)/l))}else i(r((s*.9-a.top)/(s*.6)))},s=()=>{t||(t=!0,requestAnimationFrame(a))};o.addEventListener(`focusin`,()=>{n=!0,i(1)}),window.addEventListener(`scroll`,s,{passive:!0}),window.addEventListener(`resize`,s),a()}let s=document.querySelector(`[data-voile]`),c=document.querySelector(`.site-header`),l=document.querySelector(`[data-seul]`);if(s&&c){let t=()=>{let t=!1;if(l&&!e){let e=l.getBoundingClientRect();t=e.top<=innerHeight*.6&&e.bottom>=innerHeight*.4}document.body.classList.toggle(`hero-out`,s.getBoundingClientRect().bottom<=c.offsetHeight&&!t)};window.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),t()}})(),(()=>{let e=Array.from(document.querySelectorAll(`[data-bands] .band`));e.forEach(t=>{t.querySelector(`.band__btn`).addEventListener(`click`,()=>{e.forEach(e=>{let n=e===t;e.classList.toggle(`is-open`,n),e.querySelector(`.band__btn`).setAttribute(`aria-expanded`,String(n))})})});let t=document.querySelector(`[data-guide]`);if(t){let e=`http://www.w3.org/2000/svg`,n=t.querySelector(`.guide__links`),r=t.querySelector(`.guide__grid`),i=t.querySelector(`.gcard--portrait`),a=t.querySelector(`.gcard--ask`),o=()=>{if(n.replaceChildren(),window.innerWidth<860)return;let o=r.getBoundingClientRect(),s=i.getBoundingClientRect(),c=a.getBoundingClientRect();n.setAttribute(`viewBox`,`0 0 ${o.width} ${o.height}`),t.querySelectorAll(`[data-pair]`).forEach((r,i)=>{let a=r.dataset.pair,l=t.querySelector(`[data-ask="${a}"]`),u=r.getBoundingClientRect(),d=l.getBoundingClientRect(),f=s.right-o.left,p=u.top+u.height/2-o.top,m=c.left-o.left,h=d.top+d.height/2-o.top,g=(m-f)*.5,_=document.createElementNS(e,`path`);_.setAttribute(`d`,`M${f} ${p} C${f+g} ${p} ${m-g} ${h} ${m} ${h}`),_.dataset.id=a,_.style.setProperty(`--k`,i),n.append(_),_.style.setProperty(`--len`,_.getTotalLength()),[[f,p],[m,h]].forEach(([t,r])=>{let o=document.createElementNS(e,`circle`);o.setAttribute(`cx`,t),o.setAttribute(`cy`,r),o.setAttribute(`r`,4),o.dataset.id=a,o.style.setProperty(`--k`,i),n.append(o)})})},s=(e,r)=>{t.querySelectorAll(`[data-pair="${e}"], [data-ask="${e}"]`).forEach(e=>e.classList.toggle(`is-linked`,r)),n.querySelectorAll(`[data-id="${e}"]`).forEach(e=>e.classList.toggle(`is-linked`,r))};t.querySelectorAll(`[data-pair], [data-ask]`).forEach(e=>{let t=e.dataset.pair||e.dataset.ask;e.addEventListener(`mouseenter`,()=>s(t,!0)),e.addEventListener(`mouseleave`,()=>s(t,!1))}),o(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(o),new ResizeObserver(o).observe(r)}document.querySelectorAll(`[data-cand]`).forEach(e=>{e.addEventListener(`click`,()=>{e.setAttribute(`aria-pressed`,String(e.getAttribute(`aria-pressed`)!==`true`))})})})(),document.querySelectorAll(`.ctab`).forEach(e=>{e.addEventListener(`click`,()=>{e.scrollIntoView({inline:`center`,block:`nearest`,behavior:`smooth`})})}),(()=>{let e=document.querySelector(`.tip`),t=e&&e.querySelector(`.tip__btn`);if(!t)return;let n=n=>{e.classList.toggle(`is-open`,n),t.setAttribute(`aria-expanded`,String(n))};t.addEventListener(`click`,()=>n(!e.classList.contains(`is-open`))),document.addEventListener(`click`,t=>{e.contains(t.target)||n(!1)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&n(!1)})})(),(()=>{if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`IntersectionObserver`in window))return;let e=[...document.querySelectorAll(`main h2`)].filter(e=>!e.classList.contains(`rv`)),t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-in-h2`),t.unobserve(e.target))})},{threshold:.6,rootMargin:`0px 0px -10% 0px`});e.forEach(e=>{e.classList.add(`h2-anim`),t.observe(e)})})(),(()=>{let e=document.querySelector(`.tarifs4`);if(!e)return;let t=[...e.querySelectorAll(`[role="tab"]`)],n=t.map(e=>document.getElementById(e.getAttribute(`aria-controls`))),r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=`cubic-bezier(0.16, 1, 0.3, 1)`,a=e.querySelector(`.tx-period`),o=0,s=0,c=async(e,c)=>{t.forEach((t,n)=>{t.setAttribute(`aria-selected`,String(n===e)),t.tabIndex=n===e?0:-1}),a&&(a.hidden=n[e].hasAttribute(`data-no-period`)),c&&t[e].focus();let l=++s,u=n[o],d=n[e];o=e,u===d?d.hidden=!1:!r&&u&&!u.hidden&&(await u.animate([{opacity:1},{opacity:0}],{duration:140,easing:`ease-in`}).finished.catch(()=>{}),l!==s)||(n.forEach(e=>e.hidden=e!==d),r||d.animate([{opacity:0,transform:`translateY(8px)`},{opacity:1,transform:`none`}],{duration:340,easing:i}))};t.forEach((e,n)=>{e.addEventListener(`click`,()=>c(n)),e.addEventListener(`keydown`,e=>{let r=null;e.key===`ArrowRight`&&(r=(n+1)%t.length),e.key===`ArrowLeft`&&(r=(n-1+t.length)%t.length),e.key===`Home`&&(r=0),e.key===`End`&&(r=t.length-1),r!==null&&(e.preventDefault(),c(r,!0))})});let l=[...e.querySelectorAll(`[data-period]`)].filter(e=>e.tagName===`BUTTON`);l.forEach(t=>{t.addEventListener(`click`,()=>{e.dataset.period=t.dataset.period,l.forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.period===t.dataset.period)))})});let u=document.getElementById(`tx-cmp`),d=document.getElementById(`tx-cmp-btn`);if(u&&d){let e=(e,t)=>{if(d.setAttribute(`aria-expanded`,String(e)),u.getAnimations().forEach(e=>e.cancel()),!t||r)u.hidden=!e;else if(e){u.hidden=!1;let e=u.scrollHeight,t=getComputedStyle(u).paddingTop;u.style.overflow=`clip`,u.animate([{height:`0px`,paddingTop:`0px`,opacity:0},{height:e+`px`,paddingTop:t,opacity:1}],{duration:520,easing:i}).finished.then(()=>u.style.overflow=``,()=>{})}else{let e=u.offsetHeight,t=getComputedStyle(u).paddingTop;u.style.overflow=`clip`,u.animate([{height:e+`px`,paddingTop:t,opacity:1},{height:`0px`,paddingTop:`0px`,opacity:0}],{duration:380,easing:`cubic-bezier(0.65, 0, 0.35, 1)`}).finished.then(()=>{u.hidden=!0,u.style.overflow=``},()=>{})}};d.addEventListener(`click`,()=>e(d.getAttribute(`aria-expanded`)!==`true`,!0)),e(!1,!1)}e.classList.add(`is-ready`),n.forEach((e,t)=>e.hidden=t!==0),c(0)})(),(()=>{let e=document.querySelector(`[data-seul]`);if(!e||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let t=e.querySelector(`.seul__sticky`),n=e=>Math.min(1,Math.max(0,e)),r=!1,i=!1,a=t=>e.style.setProperty(`--p`,t.toFixed(4)),o=0,s=0,c=0,l=e=>document.body.style.setProperty(`--t`,e.toFixed(4)),u=e=>{if(e===s)return;s=e;let t=o,n=performance.now();cancelAnimationFrame(c);let r=i=>{let a=Math.min(1,(i-n)/600);o=t+(e-t)*(a*a*(3-2*a)),l(o),a<1&&(c=requestAnimationFrame(r))};c=requestAnimationFrame(r)},d=()=>{if(r=!1,i)return;let o=e.getBoundingClientRect();u(+(o.top<=innerHeight*.6&&o.bottom>=innerHeight*.4));let s=e.offsetHeight-t.offsetHeight;if(s<=8)return a(1);a(n(-e.getBoundingClientRect().top/s))},f=()=>{r||(r=!0,requestAnimationFrame(d))};e.addEventListener(`focusin`,()=>{i=!0,a(1),u(1)}),window.addEventListener(`scroll`,f,{passive:!0}),window.addEventListener(`resize`,f),d()})(),(()=>{let e={refr:.7,edge:.7,disp:.43,blur:.3,tint:.2,tintColor:[200/255,200/255,200/255],high:0,low:0,flute:0,grain:.09,depth:0,rim:.17,round:.03},t={x0:.222,x1:.401};function n(t,n,r){let i=n.getContext(`webgl2`,{alpha:!1,antialias:!1});if(!i){n.remove();return}n.style.visibility=`hidden`;function a(e,t){let n=i.createShader(e);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(n));return n}function o(e,t){let n=i.createProgram();if(i.attachShader(n,a(i.VERTEX_SHADER,`#version 300 es
out vec2 v_uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`)),i.attachShader(n,a(i.FRAGMENT_SHADER,e)),i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS))throw Error(i.getProgramInfoLog(n));let r={};return t.forEach(e=>r[e]=i.getUniformLocation(n,e)),{p:n,u:r}}function s(e,t){i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,e),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,t),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,t)}function c(e,t){let n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,e,t,0,i.RGBA,i.UNSIGNED_BYTE,null),s(i.LINEAR,i.CLAMP_TO_EDGE);let r=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,r),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0),i.bindFramebuffer(i.FRAMEBUFFER,null),{tex:n,fbo:r,w:e,h:t}}let l,u,d,f,p,m=!1,h=0;function g(){l={blur:o(`#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform vec2 u_dir;
uniform float u_sigma;
in vec2 v_uv;
out vec4 o;
void main() {
  if (u_sigma < 0.05) { o = texture(u_tex, v_uv); return; }
  float stp = max(1.0, u_sigma * 3.0 / 16.0);
  vec4 sum = vec4(0.0);
  float ws = 0.0;
  for (int i = -16; i <= 16; i++) {
    float x = float(i) * stp;
    float w = exp(-0.5 * x * x / (u_sigma * u_sigma));
    sum += texture(u_tex, v_uv + u_dir * x) * w;
    ws += w;
  }
  o = sum / ws;
}`,[`u_tex`,`u_dir`,`u_sigma`]),main:o(`#version 300 es
precision highp float;
uniform sampler2D u_img;
uniform sampler2D u_blur;
uniform vec2 u_res;      // taille de sortie en pixels
uniform vec2 u_uvs;      // recadrage « cover » de l'image : échelle
uniform vec2 u_uvo;      // recadrage « cover » de l'image : décalage
uniform vec2 u_c;        // centre du bloc (pixels, origine en bas à gauche)
uniform vec2 u_hs;       // demi-taille du bloc
uniform float u_r;       // rayon des coins
uniform float u_refr;    // 0..1
uniform float u_mix;     // 0..1 part de flou
uniform float u_rim;     // 0..1
uniform float u_sat;
uniform float u_rimw;    // épaisseur du reflet en pixels
uniform float u_disp;    // 0..1 dispersion des couleurs
uniform sampler2D u_tex; // texture du verre strié
uniform float u_flute;   // 0..1 force du verre strié
uniform float u_fw;      // largeur d'un carreau de texture en pixels
const vec3 EDGE_COLOR = vec3(0.70, 0.72, 0.74);   // gris neutre de la tranche du verre
const float EDGE_FROST = 0.6;                     // part de flou du fond vu à travers la tranche
const float EDGE_BODY = 0.7;                    // opacité de base de la tranche (0 = transparente, 1 = opaque)
const float TEX_BASE = 0.337;   // gris de fond de la texture (86/255) : aucun reflet à ce niveau
uniform vec3 u_tint;     // couleur de la teinte
uniform int u_bmTint;    // mode de fusion de la teinte avec l'image (0 = Normal)
uniform int u_bmTex;     // idem pour la texture (stries et grain)
uniform int u_bmDepth;   // idem pour l'épaisseur du verre (tranche)
uniform float u_tintamt; // 0..1 intensité de la teinte
uniform float u_grain;   // 0..1 intensité du grain
uniform float u_high;    // -1..1 hautes lumières du verre (0 = inchangé)
uniform float u_low;     // -1..1 basses lumières du verre (0 = inchangé)
const float GRAIN_CELLS = 1400.0;   // nombre de grains sur la largeur de l'image
uniform float u_depth;   // 0..1 épaisseur du verre (tranche)
uniform vec2 u_dir;      // côtés de la tranche : (0,0) = tous, sinon -1/0/1 par axe (haut = +1, droite = +1)
uniform float u_edge;    // 0..1 largeur de la bande de réfraction (part du demi-côté le plus court)
const float DISP_MAX = 0.6;
in vec2 v_uv;
out vec4 o;

// Générateur de nombres aléatoires (PCG) : pas de motif visible dans le grain
uint pcg(uint v) {
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}

// Modes de fusion de la teinte (même formules que Figma / CSS)
vec3 blendOverlay(vec3 b, vec3 t) {
  return mix(1.0 - 2.0 * (1.0 - b) * (1.0 - t), 2.0 * b * t, step(b, vec3(0.5)));
}
vec3 blendMode(vec3 b, vec3 t, int m) {
  if (m == 1) return min(b, t);                                  // Assombrir
  if (m == 2) return b * t;                                      // Produit
  if (m == 3) return max(b, t);                                  // Éclaircir
  if (m == 4) return 1.0 - (1.0 - b) * (1.0 - t);                // Écran
  if (m == 5) return blendOverlay(b, t);                         // Incrustation
  if (m == 6) {                                                  // Lumière tamisée
    vec3 d = mix(sqrt(b), ((16.0 * b - 12.0) * b + 4.0) * b, step(b, vec3(0.25)));
    return mix(b + (2.0 * t - 1.0) * (d - b), b - (1.0 - 2.0 * t) * b * (1.0 - b), step(t, vec3(0.5)));
  }
  if (m == 7) return blendOverlay(t, b);                         // Lumière crue
  if (m == 8) return abs(b - t);                                 // Différence
  return t;                                                      // Normal
}

vec2 mapUV(vec2 q) { return q * u_uvs + u_uvo; }

float sdfR(vec2 p, float r) {
  vec2 q = abs(p - u_c) - u_hs + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float sdf(vec2 p) { return sdfR(p, u_r); }

void main() {
  vec2 p = gl_FragCoord.xy;
  vec2 uv = p / u_res;
  vec2 dx = dFdx(uv) * u_uvs, dy = dFdy(uv) * u_uvs;
  vec3 base = textureGrad(u_img, mapUV(uv), dx, dy).rgb;

  float d = sdf(p);
  vec2 e = vec2(1.0, 0.0);
  vec2 n = vec2(sdf(p + e.xy) - sdf(p - e.xy), sdf(p + e.yx) - sdf(p - e.yx));
  float nl = length(n);
  n = nl > 1e-4 ? n / nl : vec2(0.0);

  // Réfraction : sur les bords, le fond est tiré depuis l'intérieur (effet loupe).
  // Elle utilise des coins adoucis, sinon un trait apparaît sur la diagonale des coins droits.
  float m = min(u_hs.x, u_hs.y);
  float bz = max(u_edge, 0.02) * m;   // largeur de la bande déformée
  float rr = max(u_r, 0.25 * m);
  float dr = sdfR(p, rr);
  vec2 nr = vec2(sdfR(p + e.xy, rr) - sdfR(p - e.xy, rr), sdfR(p + e.yx, rr) - sdfR(p - e.yx, rr));
  float nrl = length(nr);
  nr = nrl > 1e-4 ? nr / nrl : vec2(0.0);
  float t = clamp(-dr / bz, 0.0, 1.0);
  float f = 1.0 - sqrt(1.0 - (1.0 - t) * (1.0 - t));
  float amp = u_refr * 0.7 * m;   // la force ne dépend pas de la largeur
  vec2 shiftRound = nr * amp * f;

  // Coins droits : la déformation est calculée séparément sur chaque axe (gauche/droite, haut/bas).
  // Elle reste continue dans les coins, sans ligne en diagonale. Les coins arrondis gardent le calcul ci-dessus.
  vec2 tt = clamp((u_hs - abs(p - u_c)) / bz, 0.0, 1.0);
  vec2 fs = 1.0 - sqrt(1.0 - (1.0 - tt) * (1.0 - tt));
  vec2 shiftSquare = sign(p - u_c) * fs * amp;
  float wSq = 1.0 - smoothstep(0.0, 0.3, u_r / m);
  vec2 shift = mix(shiftRound, shiftSquare, wSq);


  // Verre strié : la texture (image) est répétée sur le bloc, accrochée à son coin haut-gauche.
  // Elle sert à la fois de lumière (reflets) et de relief : la variation de luminosité d'un côté à l'autre
  // d'un point décale légèrement le fond.
  vec2 tp = vec2(p.x - (u_c.x - u_hs.x), (u_c.y + u_hs.y) - p.y) / u_fw;
  vec2 tdx = dFdx(tp), tdy = dFdy(tp);
  float te = 4.0 / 1254.0;   // distance de comparaison, en proportion de la texture
  float tl = textureGrad(u_tex, tp, tdx, tdy).r;
  float tgrad = textureGrad(u_tex, tp - vec2(te, 0.0), tdx, tdy).r - textureGrad(u_tex, tp + vec2(te, 0.0), tdx, tdy).r;
  shift.x += u_flute * 0.06 * u_fw * tgrad;

  // Dispersion : rouge et bleu sont déviés différemment, vert reste au milieu
  vec3 col;
  for (int c = 0; c < 3; c++) {
    float s = 1.0 + u_disp * DISP_MAX * float(1 - c);
    vec2 quv = (p - shift * s) / u_res;
    col[c] = mix(textureGrad(u_img, mapUV(quv), dx, dy)[c], texture(u_blur, mapUV(quv))[c], u_mix);
  }
  col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, u_sat);
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float hiMask = pow(clamp((lum - 0.08) / 0.92, 0.0, 1.0), 0.6);  // hautes lumières : dès les tons moyens-sombres
  col = col * (1.0 + u_high * 0.45 * hiMask) + u_high * 0.10 * hiMask;   // (verre uniquement)
  col += u_low * 0.25 * (1.0 - smoothstep(0.0, 0.6, lum));        // basses lumières (verre uniquement)
  col = mix(col, blendMode(col, u_tint, u_bmTint), u_tintamt);
  if (u_bmTex == 0) {
    col += vec3((tl - TEX_BASE) * u_flute * 0.8);                // reflets de la texture
  } else {                                                       // fusionnés avec l'image (gris neutre = 0,5)
    vec3 stries = vec3(clamp(0.5 + (tl - TEX_BASE), 0.0, 1.0));
    col = mix(col, blendMode(col, stries, u_bmTex), u_flute);
  }

  vec2 L = normalize(vec2(-1.0, 1.0));

  // Reflet : fin liseré, plus fort en haut à gauche et en bas à droite
  // Direction de la lumière et halo : calculés avec des coins adoucis (nr, dr), sinon une ligne apparaît
  // sur la diagonale des coins droits. Le liseré fin garde le vrai bord (coin net).
  float k = abs(dot(nr, L));
  float dirf = 0.3 + 0.7 * k * k;
  float rim = pow(clamp(1.0 + d / u_rimw, 0.0, 1.0), 2.0);
  float glow = pow(clamp(1.0 + dr / (u_rimw * 10.0), 0.0, 1.0), 3.0) * 0.15;
  col += vec3((rim * 0.9 + glow) * dirf * u_rim);

  // Épaisseur du verre : une tranche À L'EXTÉRIEUR du bloc. La face du verre (ci-dessus) ne change pas.
  // La tranche plie fortement le fond, est plus claire et légèrement verte (comme un verre épais vu par
  // la tranche), avec un trait de lumière sur son bord extérieur. Coins droits : calcul séparé par axe
  // (pas de ligne en diagonale) ; coins arrondis : calcul sur la distance au bloc.
  float bw = max(0.16 * m * u_depth, 0.001);                      // épaisseur de la tranche
  // Direction : (0,0) = tranche tout autour ; sinon seulement sur les côtés choisis (ex. bas + droite).
  bool allSides = u_dir.x == 0.0 && u_dir.y == 0.0;
  vec2 extLo = allSides ? vec2(bw) : max(-u_dir, vec2(0.0)) * bw;  // épaisseur côté gauche / bas
  vec2 extHi = allSides ? vec2(bw) : max(u_dir, vec2(0.0)) * bw;   // épaisseur côté droit / haut
  vec2 qc = p - u_c;
  vec2 ext = mix(extLo, extHi, step(0.0, qc));
  vec2 dq = (abs(qc) - u_hs) / max(ext, vec2(1e-3)) * step(vec2(1e-4), ext);   // 0 au bord du bloc, 1 au bord extérieur
  vec2 po = pow(clamp(dq, 0.0, 1.0), vec2(2.0));
  float profR = pow(clamp(d / bw, 0.0, 1.0), 2.0);
  float profT = mix(profR, po.x + po.y - po.x * po.y, wSq);
  vec2 shT = mix(n * profR, sign(p - u_c) * po, wSq) * bw * 1.6;
  vec3 tr;
  for (int c = 0; c < 3; c++) {
    float sc = 1.0 + u_disp * DISP_MAX * float(1 - c);
    vec2 tuv = (p - shT * sc) / u_res;
    tr[c] = mix(textureGrad(u_img, mapUV(tuv), dx, dy)[c], texture(u_blur, mapUV(tuv))[c], EDGE_FROST);
  }
  // Le verre épais est peu transparent : le fond est dépoli et recouvert d'un voile coloré
  tr = mix(tr, EDGE_COLOR, EDGE_BODY);
  tr = mix(tr, vec3(1.0) - (vec3(1.0) - tr) * (vec3(1.0) - EDGE_COLOR * 0.35), profT * 0.5);
  // Contour extérieur de la tranche. Les côtés sans tranche reculent d'1 px sous le bloc (pas de liseré).
  vec2 oLo = u_c - u_hs - extLo + (vec2(1.0) - step(vec2(1e-4), extLo));
  vec2 oHi = u_c + u_hs + extHi - (vec2(1.0) - step(vec2(1e-4), extHi));
  vec2 cO = 0.5 * (oLo + oHi), hsO = 0.5 * (oHi - oLo);
  float rO = min(u_r + (allSides ? bw * (1.0 - wSq) : 0.0), min(hsO.x, hsO.y));
  vec2 qo = abs(p - cO) - hsO + rO;
  float dO = length(max(qo, 0.0)) + min(max(qo.x, qo.y), 0.0) - rO;
  float lw = max(0.0025 * u_res.x, 1.0);
  float ring = 1.0 - smoothstep(0.0, lw, abs(dO + lw));
  vec2 dirn = normalize(mix(n, sign(p - u_c) * max(dq, vec2(1e-3)), wSq) + 1e-5);
  tr += vec3(1.0) * ring * u_depth * 0.3 * (0.25 + 0.75 * abs(dot(dirn, L)));

  if (!allSides) {
    // Extrusion en perspective : le bloc est la face avant, une copie décalée de v forme la face arrière,
    // et la tranche est la zone balayée entre les deux (les coins sont reliés, comme un cube vu de biais).
    vec2 v = normalize(u_dir) * bw;
    // dO = distance signée à la forme balayée (minimum de la distance au bloc le long du décalage)
    float lo = 0.0, hi = 1.0;
    for (int i = 0; i < 18; i++) {
      float m1 = lo + (hi - lo) / 3.0, m2 = hi - (hi - lo) / 3.0;
      if (sdf(p - m1 * v) < sdf(p - m2 * v)) hi = m2; else lo = m1;
    }
    float sStar = 0.5 * (lo + hi);
    dO = sdf(p - sStar * v);
    // sT : 0 sur l'arête de la face avant, 1 sur l'arête de la face arrière
    float sT = 0.0;
    if (sdf(p) > 0.0) {
      float a0 = 0.0, b0 = sStar;
      for (int i = 0; i < 14; i++) {
        float mid = 0.5 * (a0 + b0);
        if (sdf(p - mid * v) > 0.0) a0 = mid; else b0 = mid;
      }
      sT = b0;
    }
    vec2 p0 = p - sT * v;                                         // point correspondant sur la face avant
    vec2 nrm = normalize(vec2(sdf(p0 + e.xy) - sdf(p0 - e.xy), sdf(p0 + e.yx) - sdf(p0 - e.yx)) + 1e-6);
    vec2 shE = v * (1.6 * sT * sT);
    for (int c = 0; c < 3; c++) {
      float sc = 1.0 + u_disp * DISP_MAX * float(1 - c);
      vec2 tuv = (p - shE * sc) / u_res;
      tr[c] = mix(textureGrad(u_img, mapUV(tuv), dx, dy)[c], texture(u_blur, mapUV(tuv))[c], EDGE_FROST);
    }
    // Chaque face de la tranche a sa propre luminosité (lumière venant de la gauche)
    vec3 faceTone = EDGE_COLOR * (1.0 + 0.18 * dot(nrm, normalize(vec2(-0.9, 0.45))));
    tr = mix(tr, faceTone, EDGE_BODY);
    tr = mix(tr, vec3(1.0) - (vec3(1.0) - tr) * (vec3(1.0) - EDGE_COLOR * 0.35), sT * sT * 0.5);
    float ringE = 1.0 - smoothstep(0.0, lw, abs(dO + lw));
    tr += vec3(1.0) * ringE * u_depth * 0.3 * (0.25 + 0.75 * abs(dot(nrm, L)));
    // Arêtes qui relient les coins du bloc à ceux de la face arrière (seulement pour les coins droits)
    vec2 vn = v / length(v);
    float edgeLine = 0.0;
    for (int k = 0; k < 4; k++) {
      vec2 cp = u_c + u_hs * vec2((k & 1) == 0 ? -1.0 : 1.0, (k & 2) == 0 ? -1.0 : 1.0);
      vec2 w = p - cp;
      float t = dot(w, vn);
      float dperp = abs(w.x * vn.y - w.y * vn.x);
      edgeLine = max(edgeLine, (1.0 - smoothstep(0.0, lw, dperp)) * step(0.0, t) * step(t, bw));
    }
    tr += vec3(0.4) * edgeLine * wSq * u_depth;
  }
  // Grain fin sur le verre (face et tranche). La grille du grain est proportionnelle à l'image :
  // aperçu et export donnent le même grain, à la résolution près.
  vec2 gcell = floor(uv * vec2(GRAIN_CELLS, GRAIN_CELLS * u_res.y / u_res.x));
  uvec2 gq = uvec2(gcell);
  float gn = (float(pcg(gq.x + pcg(gq.y))) / 4294967295.0 - 0.5) * 2.0 * u_grain * 0.09;
  tr += gn;
  if (u_bmTex == 0) {
    col += gn;
  } else {                                                       // grain fusionné avec l'image
    float grainLayer = 0.5 + gn / 0.09 * 0.18;
    col = blendMode(col, vec3(grainLayer), u_bmTex);
  }

  float aT = (1.0 - smoothstep(-0.75, 0.75, dO)) * step(0.0005, u_depth);
  vec3 outside = mix(base, blendMode(base, clamp(tr, 0.0, 1.0), u_bmDepth), aT);

  float a = 1.0 - smoothstep(-0.75, 0.75, d);
  o = vec4(mix(outside, clamp(col, 0.0, 1.0), a), 1.0);
}`,`u_img.u_blur.u_res.u_uvs.u_uvo.u_c.u_hs.u_r.u_refr.u_mix.u_rim.u_sat.u_rimw.u_disp.u_edge.u_tint.u_tintamt.u_bmTint.u_bmTex.u_bmDepth.u_flute.u_fw.u_tex.u_depth.u_dir.u_grain.u_high.u_low`.split(`.`))},p=i.createTexture(),i.bindTexture(i.TEXTURE_2D,p),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array([86,86,86,255])),s(i.LINEAR,i.REPEAT),u=i.createTexture(),i.bindTexture(i.TEXTURE_2D,u),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!0),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),i.generateMipmap(i.TEXTURE_2D),s(i.LINEAR_MIPMAP_LINEAR,i.CLAMP_TO_EDGE);let n=Math.min(t.naturalWidth,r.bgBlur?480:1280),a=Math.max(1,Math.round(t.naturalHeight*n/t.naturalWidth));d=c(n,a),f=c(n,a);let h=(r.bgBlur||e.blur*.02)*n;i.useProgram(l.blur.p),i.uniform1i(l.blur.u.u_tex,0),i.uniform1f(l.blur.u.u_sigma,h),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,d.fbo),i.viewport(0,0,n,a),i.bindTexture(i.TEXTURE_2D,u),i.uniform2f(l.blur.u.u_dir,1/n,0),i.drawArrays(i.TRIANGLES,0,3),i.bindFramebuffer(i.FRAMEBUFFER,f.fbo),i.bindTexture(i.TEXTURE_2D,d.tex),i.uniform2f(l.blur.u.u_dir,0,1/a),i.drawArrays(i.TRIANGLES,0,3),i.bindFramebuffer(i.FRAMEBUFFER,null),m=!0}function _(){if(h=0,!m)return;let t=n.width,a=n.height;if(!t||!a)return;let o=l.main,s=r.geometry(t,a),c=s.fx,d=s.fy,g=s.posX,_=s.posY,v=s.hsx,y=s.hsy;i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,t,a),i.useProgram(o.p),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,r.bgBlur?f.tex:u),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,f.tex),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,p),i.uniform1i(o.u.u_img,0),i.uniform1i(o.u.u_blur,1),i.uniform1i(o.u.u_tex,2),i.uniform2f(o.u.u_res,t,a),i.uniform2f(o.u.u_uvs,c,d),i.uniform2f(o.u.u_uvo,(1-c)*g,(1-d)*(1-_)),i.uniform2f(o.u.u_c,s.cx,s.cy),i.uniform2f(o.u.u_hs,v,y),i.uniform1f(o.u.u_r,s.r==null?e.round*Math.min(v,y):s.r),i.uniform1f(o.u.u_refr,e.refr),i.uniform1f(o.u.u_mix,1),i.uniform1f(o.u.u_rim,e.rim),i.uniform1f(o.u.u_sat,1),i.uniform1f(o.u.u_rimw,.003*t),i.uniform1f(o.u.u_disp,e.disp),i.uniform1f(o.u.u_edge,e.edge),i.uniform3f(o.u.u_tint,...e.tintColor),i.uniform1f(o.u.u_tintamt,e.tint*.8),i.uniform1i(o.u.u_bmTint,0),i.uniform1i(o.u.u_bmTex,0),i.uniform1i(o.u.u_bmDepth,0),i.uniform1f(o.u.u_flute,e.flute),i.uniform1f(o.u.u_depth,e.depth),i.uniform1f(o.u.u_grain,e.grain),i.uniform1f(o.u.u_high,e.high),i.uniform1f(o.u.u_low,e.low),i.uniform2f(o.u.u_dir,0,0),i.uniform1f(o.u.u_fw,.4*t),i.drawArrays(i.TRIANGLES,0,3),n.style.visibility=``}let v=()=>{h||=requestAnimationFrame(_)};function y(){let e=Math.min(window.devicePixelRatio||1,r.maxDpr||2),t=Math.max(1,Math.round(n.clientWidth*e)),i=Math.max(1,Math.round(n.clientHeight*e));(n.width!==t||n.height!==i)&&(n.width=t,n.height=i),v()}function b(){try{g()}catch{n.remove();return}new ResizeObserver(y).observe(n),r.observe&&r.observe(v),y(),r.flag&&(r.flagTarget||document.documentElement).classList.add(r.flag)}(t.decode?t.decode():Promise.resolve()).then(b,()=>n.remove())}function r(e,t,n){let r=getComputedStyle(e).objectPosition.split(` `).map(e=>parseFloat(e)/100),i=Number.isFinite(r[0])?r[0]:.5,a=Number.isFinite(r[1])?r[1]:.5,o=t/n,s=e.naturalWidth/e.naturalHeight,c=o>s?1:o/s,l=o>s?s/o:1;return{fx:c,fy:l,posX:i,posY:a,ox:(1-c)*i,oy:(1-l)*(1-a)}}let i=document.querySelector(`[data-voile]`),a=i&&i.querySelector(`.voile__layer--1`);if(i&&a&&!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){let e=document.createElement(`canvas`);e.className=`voile__glass`,e.setAttribute(`aria-hidden`,`true`),a.after(e);let o=()=>{let e=parseFloat(i.style.getPropertyValue(`--p`));return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0};n(a,e,{flag:`has-glass`,observe:e=>new MutationObserver(e).observe(i,{attributes:!0,attributeFilter:[`style`]}),geometry:(e,n)=>{let s=parseFloat(i.dataset.glassStart),c=parseFloat(i.dataset.glassEnd),l=Number.isFinite(s)?s:.38,u=Number.isFinite(c)?c:.9,d=-.1+Math.min(1,Math.max(0,(o()-l)/(u-l)))*1.1,f=r(a,e,n),p=t=>(t-f.ox)/f.fx*e,m=e=>(1-e-f.oy)/f.fy*n,h=p(t.x0),g=p(t.x1),_=m(d),v=m(1.1),y=(g-h)/2,b=(_-v)/2;return b<.5&&(y=0,b=0),{fx:f.fx,fy:f.fy,posX:f.posX,posY:f.posY,cx:(h+g)/2,cy:(_+v)/2,hsx:y,hsy:b}}})}let o=document.querySelector(`[data-glass-card]`),s=o&&o.querySelector(`.nofait__bg`),c=o&&o.querySelector(`.nofait__list`);if(o&&s&&c){let e=document.createElement(`canvas`);e.className=`nofait__glass`,e.setAttribute(`aria-hidden`,`true`),s.after(e),n(s,e,{bgBlur:.04,observe:e=>{let t=new ResizeObserver(e);t.observe(o),t.observe(c),document.fonts&&document.fonts.ready&&document.fonts.ready.then(e)},geometry:(e,t)=>{let n=r(s,e,t),i=o.getBoundingClientRect(),a=c.getBoundingClientRect(),l=e/i.width,u=o.querySelector(`.nofait__head`).getBoundingClientRect().bottom<=a.top+1,d=Math.max(16,a.left-i.left-24)*l,f=e-16*l,p=(u?Math.max(16,a.top-i.top-24):16)*l,m=t-16*l;return{fx:n.fx,fy:n.fy,posX:n.posX,posY:n.posY,cx:(d+f)/2,cy:t-(p+m)/2,hsx:(f-d)/2,hsy:(m-p)/2,r:6*l}}})}document.querySelectorAll(`[data-glass-stage]`).forEach(e=>{let t=e.querySelector(`.etapes__img`),i=e.querySelector(`.etapes__bg`);if(t&&i){let a=(t,n)=>{let r=parseFloat(getComputedStyle(e).getPropertyValue(t));return Number.isFinite(r)?r:n},o=a(`--fond-flou`,.04),s=a(`--fond-voile`,.7),c=getComputedStyle(e).getPropertyValue(`--fond-voile-couleur`).trim()||`0, 0, 0`,l=window.matchMedia(`(min-width: 53.8125rem)`),u=[...e.querySelectorAll(`.panel__body`)],d=()=>{let a=document.createElement(`canvas`);a.width=t.naturalWidth,a.height=t.naturalHeight;let d=a.getContext(`2d`);d.drawImage(t,0,0),d.fillStyle=`rgba(${c}, ${s})`,d.fillRect(0,0,a.width,a.height),a.toBlob(t=>{if(!t)return;let a=new Image;a.className=`etapes__img`,a.alt=``,a.src=URL.createObjectURL(t),i.after(a);let s=document.createElement(`canvas`);s.className=`etapes__glass`,s.setAttribute(`aria-hidden`,`true`),i.append(s),n(a,s,{bgBlur:o,maxDpr:1,flag:`has-stage-glass`,flagTarget:e,observe:t=>{let n=()=>{let t=e.getBoundingClientRect();return t.bottom>0&&t.top<window.innerHeight};window.addEventListener(`scroll`,()=>{n()&&t()},{passive:!0}),new ResizeObserver(t).observe(e),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t)},geometry:(e,t)=>{let n=r(a,e,t),i={fx:n.fx,fy:n.fy,posX:n.posX,posY:n.posY,cx:0,cy:0,hsx:0,hsy:0};if(!l.matches||!document.documentElement.classList.contains(`js-anim`))return i;let o=e/s.clientWidth,c=1/0,d=1/0,f=-1/0,p=-1/0;if(u.forEach(e=>{let t=e.getBoundingClientRect();c=Math.min(c,t.left),d=Math.min(d,t.top),f=Math.max(f,t.right),p=Math.max(p,t.bottom)}),!Number.isFinite(c))return i;let m=c*o,h=f*o,g=d*o,_=p*o;return{...i,cx:(m+h)/2,cy:t-(g+_)/2,hsx:(h-m)/2,hsy:(_-g)/2,r:6*o}}})})};t.complete&&t.naturalWidth?d():t.addEventListener(`load`,d,{once:!0})}})})();