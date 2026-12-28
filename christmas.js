/* زينة شتا و 2027 — للإزالة: امسح سطر <script src="christmas.js"></script> */
(function () {
  if (window.__winter) return; window.__winter = true;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.createElement('div');
  root.setAttribute('aria-hidden', 'true');
  root.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:10020;overflow:hidden';
  document.body.appendChild(root);

  /* التلج */
  var cv = document.createElement('canvas'), cx = cv.getContext('2d'), W, H, flakes = [];
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
  root.appendChild(cv);
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size(); addEventListener('resize', size);
  for (var i = 0; i < (calm ? 0 : 70); i++)
    flakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.3 + .7, v: Math.random() * .6 + .35, p: Math.random() * 6 });

  /* اللمبات */
  var lights = document.createElement('div');
  lights.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:30px';
  root.appendChild(lights);
  function drawLights() {
    var n = Math.ceil(innerWidth / 90), s = '<svg width="' + n * 90 + '" height="30">';
    for (var k = 0; k < n; k++) {
      var x = k * 90;
      s += '<path d="M' + x + ' 0q45 18 90 0" fill="none" stroke="#3b4a3f" stroke-width="1.5"/>';
      [[18, 6], [45, 9], [72, 6]].forEach(function (b, j) {
        var c = ['#ffd27a', '#ff8a70', '#fff0c2'][j];
        s += '<g class="mx-wb" style="animation-delay:' + ((k + j) % 4) * .5 + 's;color:' + c + '"><rect x="' + (x + b[0] - 2) + '" y="' + b[1] + '" width="4" height="4" fill="#8a7a55"/><ellipse cx="' + (x + b[0]) + '" cy="' + (b[1] + 9) + '" rx="3.5" ry="5.5" fill="' + c + '"/></g>';
      });
    }
    lights.innerHTML = s + '</svg>';
  }
  drawLights(); addEventListener('resize', drawLights);

  var css = document.createElement('style');
  css.textContent = '.mx-wb{animation:mxwb 2s ease-in-out infinite;filter:drop-shadow(0 0 5px currentColor)}@keyframes mxwb{50%{opacity:.4}}'
    + '.mx-wl{transform-box:fill-box;transform-origin:50% 0;animation:mxwl .7s ease-in-out infinite alternate}.mx-wl2{animation-delay:-.7s}@keyframes mxwl{from{transform:rotate(24deg)}to{transform:rotate(-24deg)}}'
    + '@media (prefers-reduced-motion:reduce){.mx-wb,.mx-wl{animation:none}}';
  root.appendChild(css);

  /* الغزالة بتجر عربية بابا نويل */
  function deer(x) {
    var far = '', near = '';
    for (var i = 0; i < 4; i++) {
      var leg = '<g class="mx-leg" data-i="' + i + '" data-d="' + x + '"><path fill="url(#mxleg' + (i < 2 ? 'f' : 'n') + ')"/><path fill="url(#mxleg' + (i < 2 ? 'f' : 'n') + ')"/><path fill="#231710"/></g>';
      if (i < 2) far += leg; else near += leg;
    }
    return '<g transform="translate(' + x + ',0)"><g class="mx-body">' + far
      + '<path d="M9 39Q1 34 3 29Q10 31 14 38Z" fill="#f6ead8"/>'
      + '<path d="M8 43C8 33 18 33 27 36C34 37 39 34 44 34C52 35 54 45 49 52C44 58 36 53 28 54C18 57 8 54 8 43Z" fill="url(#mxfur)"/>'
      + '<path d="M17 52Q29 49 43 54Q32 58 17 52Z" fill="#e8cfae" opacity=".75"/>'
      + '<path d="M38 38C46 32 48 22 55 16L65 21C60 28 60 40 52 49C47 47 42 44 38 38Z" fill="url(#mxfur)"/>'
      + '<path d="M55 38Q57 45 50 52Q50 45 46 43Z" fill="#efdcc0"/>'
      + '<path d="M58 15Q55 6 59 -1M59 6Q52 4 50 -2M58 10L64 4M62 15Q66 4 75 2M66 8L65 0M70 4L77 7" stroke="#8a6a45" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      + '<path d="M56 18Q47 17 45 10Q54 9 59 16Z" fill="url(#mxfur)"/><path d="M55 16L49 12" stroke="#d9a58a" stroke-width="1.5" stroke-linecap="round"/>'
      + '<path d="M54 19C55 12 65 12 68 18L76 24C79 28 75 32 71 30L60 28C55 27 53 23 54 19Z" fill="url(#mxfur)"/>'
      + '<path d="M70 23Q77 24 77 28Q75 31 70 29Z" fill="#d9bd9c"/><ellipse cx="76" cy="26" rx="2.4" ry="2" fill="#2a1a14"/><circle cx="75.3" cy="25.3" r=".6" fill="#fff"/>'
      + '<ellipse cx="63" cy="20" rx="1.8" ry="1.5" fill="#160d08"/><circle cx="63.5" cy="19.5" r=".55" fill="#fff"/>'
      + '<path d="M43 34Q47 43 55 46" stroke="#a3271f" stroke-width="3.2" fill="none"/><circle cx="48" cy="42" r="2" fill="#f5cd55"/><circle cx="53" cy="46" r="2" fill="#f5cd55"/>'
      + near + '</g></g>';
  }
  /* حركة الجري: مفصلين لكل رجل */
  var legs = [], bodies = [];
  function bone(x1, y1, x2, y2, w1, w2) {
    var a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, c = Math.cos(a), n = Math.sin(a);
    return 'M' + (x1 + c * w1) + ' ' + (y1 + n * w1) + 'L' + (x2 + c * w2) + ' ' + (y2 + n * w2) + 'Q' + (x2 + (x2 - x1) * .1) + ' ' + (y2 + (y2 - y1) * .1) + ' ' + (x2 - c * w2) + ' ' + (y2 - n * w2) + 'L' + (x1 - c * w1) + ' ' + (y1 - n * w1) + 'Z';
  }
  function run(t) {
    legs.forEach(function (g) {
      var i = +g.dataset.i, d = +g.dataset.d, front = i % 2 === 1;
      var p = t + d * .045 + [0.7, 3.9, 0, 3.2][i];
      var hx = (front ? 43 : 17) + (i < 2 ? 3 : 0), hy = 48;
      var a = Math.sin(p) * .75 + (front ? .1 : -.1), lift = Math.max(0, Math.cos(p));
      var kx = hx + Math.sin(a) * 12, ky = hy + Math.cos(a) * 12;
      var b = a + (front ? -1.5 * lift : 1.1 * lift - .35);
      var fx = kx + Math.sin(b) * 13, fy = ky + Math.cos(b) * 13;
      g.children[0].setAttribute('d', bone(hx, hy - 3, kx, ky, 4.6, 2));
      g.children[1].setAttribute('d', bone(kx, ky, fx, fy, 2.1, 1.3));
      g.children[2].setAttribute('d', bone(fx, fy, fx + Math.sin(b) * 3.5, fy + Math.cos(b) * 3.5, 1.5, 2.6));
    });
    bodies.forEach(function (g, i) { g.setAttribute('transform', 'translate(0 ' + (Math.sin(t + i * 3) * 2.2) + ') rotate(' + (Math.cos(t + i * 3) * 2.5) + ' 30 46)'); });
  }
  function sparks() {
    var o = '';
    [[-6,56],[-18,44],[-30,62],[-44,50],[-58,66],[-70,54]].forEach(function (p, j) {
      o += '<path class="mx-wb" style="color:#ffd27a;animation-delay:' + j * .25 + 's" transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + (1 - j * .11) + ')" d="M0-6L1.6-1.6 6 0 1.6 1.6 0 6-1.6 1.6-6 0-1.6-1.6z" fill="#ffe3a3"/>';
    });
    return o;
  }
  var sleigh = document.createElement('div');
  sleigh.style.cssText = 'position:absolute;left:0;top:0;width:min(250px,62vw);will-change:transform';
  sleigh.innerHTML = '<svg viewBox="40 -6 348 94" width="100%" style="display:block;overflow:visible;filter:drop-shadow(0 3px 4px rgba(0,0,0,.45)) drop-shadow(0 0 7px rgba(255,210,122,.35))">'
    + '<defs><linearGradient id="mxred" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2463b"/><stop offset="1" stop-color="#7d1712"/></linearGradient>'
    + '<radialGradient id="mxfur" cx=".55" cy=".2" r=".95"><stop offset="0" stop-color="#d39a63"/><stop offset=".55" stop-color="#94592f"/><stop offset="1" stop-color="#4c2a16"/></radialGradient>'
    + '<linearGradient id="mxlegn"><stop offset="0" stop-color="#a86b3b"/><stop offset="1" stop-color="#5b341c"/></linearGradient>'
    + '<linearGradient id="mxlegf"><stop offset="0" stop-color="#6d4125"/><stop offset="1" stop-color="#38200f"/></linearGradient></defs>'
    + '<g transform="translate(120 0)">' + sparks() + '</g>'
    + '<g transform="translate(84,0)">'
    + '<path d="M70 50Q105 62 135 45T196 42T263 42" stroke="#e0b64f" stroke-width="1.5" fill="none"/>'
    + '<circle cx="18" cy="35" r="13" fill="#7a5230"/><path d="M12 24l6-7 5 8" fill="#2e7d4f"/>'
    + '<circle cx="42" cy="34" r="11" fill="#b8322a"/><circle cx="45" cy="19" r="7" fill="#f0c6a0"/><path d="M38 17Q44 2 56 16z" fill="#c0392b"/><circle cx="56" cy="16" r="3" fill="#fff"/><path d="M38 17h16" stroke="#fff" stroke-width="3"/><path d="M39 21q6 18 14 0q-7 4-14 0" fill="#fff"/><circle cx="48" cy="18" r="1" fill="#222"/>'
    + '<path d="M50 33l18 8" stroke="#b8322a" stroke-width="5" stroke-linecap="round"/>'
    + '<path d="M4 34q10 2 18 10h36q4-10 14-10-2 8 0 18-3 13-17 13H22Q6 63 4 34z" fill="url(#mxred)" stroke="#f3cd6a" stroke-width="2"/>'
    + '<path d="M18 65v7m34-7v7M6 72h62q11 0 10-9" stroke="#e0b64f" stroke-width="3" fill="none" stroke-linecap="round"/>'
    + deer(88) + deer(155) + deer(222) + '</g></svg>';
  root.appendChild(sleigh);
  legs = [].slice.call(sleigh.querySelectorAll('.mx-leg'));
  bodies = [].slice.call(sleigh.querySelectorAll('.mx-body'));
  run(0);

  /* شجرة وهدايا وتهنئة بطاقية سانتا */
  var tree = document.createElement('div');
  tree.style.cssText = 'position:absolute;right:6px;bottom:calc(4px + env(safe-area-inset-bottom));width:50px;opacity:.9';
  var t = '<svg viewBox="0 0 80 100" width="100%"><rect x="35" y="80" width="10" height="12" fill="#6b4327"/><path d="M40 6L60 36H20z" fill="#2f8a57"/><path d="M40 24L66 60H14z" fill="#27764a"/><path d="M40 44L72 82H8z" fill="#1f633e"/><circle cx="40" cy="7" r="4" fill="#ffd27a" class="mx-wb" style="color:#ffd27a"/>';
  [[34,30,'#ff8a70'],[47,44,'#ffd27a'],[29,52,'#9fd3ff'],[52,65,'#ff8a70'],[24,72,'#ffd27a'],[40,71,'#fff0c2']].forEach(function (b, j) {
    t += '<circle class="mx-wb" style="color:' + b[2] + ';animation-delay:' + j * .3 + 's" cx="' + b[0] + '" cy="' + b[1] + '" r="3" fill="' + b[2] + '"/>';
  });
  t += '<path d="M6 83h20v16H6z" fill="#b8322a"/><path d="M16 83v16M10 79q6 0 6 4 0-4 6-4" stroke="#ffd27a" stroke-width="2.5" fill="none"/><path d="M54 87h18v12H54z" fill="#2c6fa8"/><path d="M63 87v12" stroke="#fff" stroke-width="2.5"/></svg>';
  tree.innerHTML = t; root.appendChild(tree);

  var hi = document.createElement('div');
  hi.style.cssText = 'position:absolute;bottom:calc(108px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);white-space:nowrap;font:italic 600 14px Georgia,serif;color:#ffe3a3;background:rgba(10,16,40,.75);padding:5px 14px;border-radius:20px;transition:opacity 1s';
  hi.innerHTML = 'Happy New Year 2027<svg width="22" height="18" viewBox="0 0 22 18" style="position:absolute;top:-9px;right:-6px;transform:rotate(18deg)"><path d="M2 15Q8-4 19 9l-4 6z" fill="#c0392b"/><rect x="0" y="13" width="17" height="5" rx="2.5" fill="#fff"/><circle cx="19" cy="10" r="3" fill="#fff"/></svg>';
  var door = document.getElementById('welcomeOverlay');
  if (door) root.appendChild(hi);
  if (door) door.addEventListener('click', function () { hi.style.opacity = 0; });
  setTimeout(function () { hi.style.opacity = 0; }, 6000);

  /* الحركة: رايحين جايين، وكل مرة على ارتفاع مختلف */
  var dir = 1, x = -200, lane = .14, last = 0, clock = 0;
  function frame(now) {
    var d = Math.min((now - (last || now)) / 16.7, 3); last = now; clock += d;
    cx.clearRect(0, 0, W, H); cx.fillStyle = 'rgba(255,255,255,.8)';
    flakes.forEach(function (f) {
      f.y += f.v * d; f.x += Math.sin(clock / 50 + f.p) * .3 * d;
      if (f.y > H) { f.y = -4; f.x = Math.random() * W; }
      if (f.r > 2.2) { cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 1; cx.beginPath();
        for (var a = 0; a < 3; a++) { var g = a * 1.047 + clock / 90 + f.p, dx = Math.cos(g) * f.r * 1.7, dy = Math.sin(g) * f.r * 1.7; cx.moveTo(f.x - dx, f.y - dy); cx.lineTo(f.x + dx, f.y + dy); }
        cx.stroke(); }
      else { cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 7); cx.fill(); }
    });
    var w = sleigh.offsetWidth; x += dir * .85 * d;
    if ((dir > 0 && x > W + 40) || (dir < 0 && x < -w - 40)) { dir = -dir; lane = .1 + Math.random() * .7; }
    sleigh.style.transform = 'translate(' + x + 'px,' + (H * lane + Math.sin(clock / 35) * 14) + 'px) scaleX(' + dir + ')';
    run(clock / 6.5);
    requestAnimationFrame(frame);
  }
  if (calm) sleigh.style.display = 'none';
  requestAnimationFrame(frame);

  /* المزيكا: لحن أجراس أصلي، بتشتغل مع أول دوسة، والزرار يكتمها */
  var btn = document.createElement('button'), ac, timer, step = 0, next = 0;
  btn.type = 'button'; btn.textContent = '🔇'; btn.setAttribute('aria-label', 'تشغيل المزيكا');
  btn.style.cssText = 'position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:10021;width:40px;height:40px;border-radius:50%;border:1px solid #ffd27a;background:rgba(10,16,40,.85);font-size:18px;cursor:pointer';
  /* لحن شتوي هادي (أصلي): وسادة ناعمة، صندوق موسيقى، وهوا خفيف */
  var chords = [[131,262,330,392,494],[110,262,330,392,440],[87,262,330,349,440],[98,247,294,392,440]];
  var box = [[4,0,3,0,2,0,3,0],[3,0,2,1,0,0,2,0],[4,0,0,3,2,0,1,0],[2,0,3,0,4,0,0,0]];
  var out, bar = 0;
  function note(f, at, attack, len, vol, type) {
    var o = ac.createOscillator(), v = ac.createGain();
    o.type = type || 'sine'; o.frequency.value = f;
    v.gain.setValueAtTime(.0001, at); v.gain.linearRampToValueAtTime(vol, at + attack); v.gain.exponentialRampToValueAtTime(.0001, at + len);
    o.connect(v); v.connect(out); o.start(at); o.stop(at + len + .05);
  }
  function setup() {
    out = ac.createGain(); out.connect(ac.destination); bar = 0;
    var echo = ac.createDelay(1), fb = ac.createGain(), soft = ac.createBiquadFilter();
    echo.delayTime.value = .45; fb.gain.value = .35; soft.type = 'lowpass'; soft.frequency.value = 2200;
    out.connect(echo); echo.connect(soft); soft.connect(fb); fb.connect(echo); soft.connect(ac.destination);
    var buf = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var wind = ac.createBufferSource(), band = ac.createBiquadFilter(), wv = ac.createGain(), lfo = ac.createOscillator(), depth = ac.createGain();
    wind.buffer = buf; wind.loop = true; band.type = 'bandpass'; band.frequency.value = 420; band.Q.value = 1.2; wv.gain.value = .012;
    lfo.frequency.value = .09; depth.gain.value = 180; lfo.connect(depth); depth.connect(band.frequency);
    wind.connect(band); band.connect(wv); wv.connect(ac.destination); wind.start(); lfo.start();
  }
  function play() {
    while (next < ac.currentTime + 1) {
      var ch = chords[bar % 4], mel = box[bar % 4];
      note(ch[0], next, .8, 4.6, .06);
      for (var k = 1; k < 4; k++) note(ch[k], next, 1.4, 4.8, .022, 'triangle');
      for (var i = 0; i < 8; i++) if (i % 2 === 0 || mel[i]) {
        var f = ch[mel[i] || 1] * 2, t = next + i * .5;
        note(f, t, .01, 2.2, .05); note(f * 3, t, .01, .5, .005);
      }
      next += 4; bar++;
    }
  }
  var muted = false;
  try { muted = localStorage.getItem('mxMute') === '1'; } catch (e) {}
  function start() {
    if (timer) return;
    ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); next = ac.currentTime + .05; setup();
    play(); timer = setInterval(play, 200);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; ac.close(); } }
  function icon() { btn.textContent = muted ? '🔇' : '🔊'; btn.setAttribute('aria-label', muted ? 'تشغيل الصوت' : 'كتم الصوت'); }
  btn.onclick = function (e) {
    e.stopPropagation();
    muted = !muted; icon();
    try { localStorage.setItem('mxMute', muted ? '1' : '0'); } catch (err) {}
    if (muted) stop(); else start();
  };
  /* المتصفح مش بيسمح بصوت قبل أول لمسة، فبنشغل مع أول دوسة */
  function first(e) {
    if (e.target === btn) return;
    if (!muted) start();
    if (timer || muted) ['click', 'touchend', 'keydown'].forEach(function (n) { document.removeEventListener(n, first, true); });
  }
  ['click', 'touchend', 'keydown'].forEach(function (n) { document.addEventListener(n, first, true); });
  document.addEventListener('visibilitychange', function () { if (timer) { if (document.hidden) ac.suspend(); else ac.resume(); } });
  icon();
  document.body.appendChild(btn);
})();
