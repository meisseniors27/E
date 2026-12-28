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
    flakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .7, v: Math.random() * .6 + .35, p: Math.random() * 6 });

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
    function leg(px, c) { return '<g class="mx-wl ' + c + '"><path d="M' + px + ' 48l-2 12 2 11" stroke="#6b4327" stroke-width="3" fill="none" stroke-linecap="round"/></g>'; }
    return '<g transform="translate(' + x + ',0)">' + leg(14, '') + leg(38, 'mx-wl2') + leg(20, 'mx-wl2') + leg(44, '')
      + '<ellipse cx="29" cy="45" rx="21" ry="11" fill="#8d5a34"/><ellipse cx="31" cy="50" rx="14" ry="5" fill="#c99a6e"/><path d="M9 40l-6-6 2 9z" fill="#f3e2cc"/>'
      + '<path d="M42 42L52 20l9 5-8 24z" fill="#8d5a34"/><ellipse cx="60" cy="22" rx="10" ry="7" fill="#9a653c" transform="rotate(18 60 22)"/>'
      + '<circle cx="69" cy="26" r="2.6" fill="#c0392b"/><circle cx="61" cy="20" r="1.4" fill="#111"/><path d="M53 18l-7-6 9 2z" fill="#6b4327"/>'
      + '<path d="M57 16q-4-9 2-14m-2 8l-7-5m9 0l6-1M62 16q2-8 10-11m-7 5l-1-8" stroke="#d8b98a" stroke-width="2" fill="none" stroke-linecap="round"/>'
      + '<path d="M45 34l9 12" stroke="#b03a2e" stroke-width="3"/><circle cx="50" cy="42" r="2.3" fill="#f1c40f"/></g>';
  }
  var sleigh = document.createElement('div');
  sleigh.style.cssText = 'position:absolute;left:0;top:0;width:min(160px,38vw);will-change:transform';
  sleigh.innerHTML = '<svg viewBox="0 0 230 82" width="100%" style="display:block;filter:drop-shadow(0 3px 4px rgba(0,0,0,.45))">'
    + '<path d="M70 50Q105 62 135 45T196 42" stroke="#e0b64f" stroke-width="1.5" fill="none"/>'
    + '<circle cx="18" cy="35" r="13" fill="#7a5230"/><path d="M12 24l6-7 5 8" fill="#2e7d4f"/>'
    + '<circle cx="42" cy="34" r="11" fill="#b8322a"/><circle cx="45" cy="19" r="7" fill="#f0c6a0"/><path d="M38 17Q44 2 56 16z" fill="#c0392b"/><circle cx="56" cy="16" r="3" fill="#fff"/><path d="M38 17h16" stroke="#fff" stroke-width="3"/><path d="M39 21q6 18 14 0q-7 4-14 0" fill="#fff"/><circle cx="48" cy="18" r="1" fill="#222"/>'
    + '<path d="M50 33l18 8" stroke="#b8322a" stroke-width="5" stroke-linecap="round"/>'
    + '<path d="M4 34q10 2 18 10h36q4-10 14-10-2 8 0 18-3 13-17 13H22Q6 63 4 34z" fill="#a5231d" stroke="#e0b64f" stroke-width="2"/>'
    + '<path d="M18 65v7m34-7v7M6 72h62q11 0 10-9" stroke="#e0b64f" stroke-width="3" fill="none" stroke-linecap="round"/>'
    + deer(88) + deer(155) + '</svg>';
  root.appendChild(sleigh);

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
      cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 7); cx.fill();
    });
    var w = sleigh.offsetWidth; x += dir * 1.1 * d;
    if ((dir > 0 && x > W + 40) || (dir < 0 && x < -w - 40)) { dir = -dir; lane = .1 + Math.random() * .7; }
    sleigh.style.transform = 'translate(' + x + 'px,' + (H * lane + Math.sin(clock / 35) * 14) + 'px) scaleX(' + dir + ')';
    requestAnimationFrame(frame);
  }
  if (calm) sleigh.style.display = 'none';
  requestAnimationFrame(frame);

  /* المزيكا: لحن أجراس أصلي، مقفولة لحد ما الزائر يدوس */
  var btn = document.createElement('button'), ac, timer, step = 0, next = 0;
  var tune = [659,784,880,784,659,587,523,0,587,659,784,659,587,523,587,0];
  btn.type = 'button'; btn.textContent = '🔇'; btn.setAttribute('aria-label', 'تشغيل المزيكا');
  btn.style.cssText = 'position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:10021;width:40px;height:40px;border-radius:50%;border:1px solid #ffd27a;background:rgba(10,16,40,.85);font-size:18px;cursor:pointer';
  function bell(f, at) {
    [[1, .09], [2.76, .02]].forEach(function (p) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f * p[0]; g.gain.setValueAtTime(p[1], at); g.gain.exponentialRampToValueAtTime(.0001, at + 1.2);
      o.connect(g); g.connect(ac.destination); o.start(at); o.stop(at + 1.3);
    });
  }
  function play() { while (next < ac.currentTime + .5) { var f = tune[step++ % tune.length]; if (f) bell(f, next); next += .42; } }
  btn.onclick = function (e) {
    e.stopPropagation();
    if (timer) { clearInterval(timer); timer = null; ac.close(); btn.textContent = '🔇'; return; }
    ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); next = ac.currentTime + .05; step = 0;
    play(); timer = setInterval(play, 200); btn.textContent = '🔔';
  };
  document.body.appendChild(btn);
})();
