/* Christmas mode — snow + lights + toggle. Pure JS, no libraries.
   Active automatically from 1 December to 7 January. Remove the <script> tag to turn off for good. */
(function () {
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var inSeason = (m === 11) || (m === 0 && d <= 7);
  // Pages that never get decorations (exam + team/admin pages). Add a page name here to exclude it.
  var EXCLUDE = ['revit3-exam.html', 'revit3-exam-admin.html', 'sc-team-dashboard.html', 'sc-team-login.html',
                 'scdc-leads-dashboard.html', 'course-roster.html', 'certificates-list.html', 'email-test.html',
                 'giveaway-admin.html'];
  // Christmas giveaway gift icon (bottom-right, opens giveaway.html). Set to false to hide it everywhere.
  // It shows only while the giveaway is running (opened from giveaway-admin.html) and hides once the team ends it.
  var GIVEAWAY_PROMO = true;
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (EXCLUDE.indexOf(page) !== -1) return;
  if (!inSeason || window.__xmasLoaded) return;
  window.__xmasLoaded = true;

  var SANTA_SVG = '<svg viewBox="0 0 230 62" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M62 38 L96 32 M62 38 L166 32" stroke="#d4af37" stroke-width="1.4" fill="none"/><path d="M2 56 h62 q8 0 8 -8" stroke="#d4af37" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M4 34 h56 q4 0 4 4 v8 q0 6 -6 6 h-46 q-8 0 -8 -10z" fill="#c0392b"/><path d="M6 36 h52" stroke="#ffd24d" stroke-width="1.5"/><ellipse cx="14" cy="27" rx="9" ry="10" fill="#7a5230"/><path d="M10 18 q4 -4 8 0" stroke="#5c3a1a" stroke-width="2" fill="none"/><circle cx="34" cy="28" r="11" fill="#d63031"/><path d="M25 30 h18" stroke="#fff" stroke-width="3"/><circle cx="36" cy="13" r="7" fill="#f1c27d"/><path d="M29 13 q0 12 7 13 q7 -1 7 -13 q-3 5 -7 5 q-4 0 -7 -5z" fill="#fff"/><path d="M29 10 q7 -12 15 -1 z" fill="#d63031"/><path d="M28 10 h16" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="44" cy="2.5" r="2.5" fill="#fff"/><circle cx="38" cy="12" r="0.9" fill="#1a1a1a"/><circle cx="39.5" cy="15" r="1.2" fill="#e88"/><path d="M44 30 l14 6" stroke="#d63031" stroke-width="4" stroke-linecap="round"/><g transform="translate(80,4)"><line class="lg" x1="16" y1="33" x2="16" y2="48" stroke="#5c3a1a" stroke-width="3" stroke-linecap="round"/><line class="lg lg2" x1="22" y1="33" x2="22" y2="48" stroke="#6e4522" stroke-width="3" stroke-linecap="round"/><line class="lg lg2" x1="38" y1="33" x2="38" y2="48" stroke="#5c3a1a" stroke-width="3" stroke-linecap="round"/><line class="lg" x1="44" y1="33" x2="44" y2="48" stroke="#6e4522" stroke-width="3" stroke-linecap="round"/><ellipse cx="30" cy="28" rx="18" ry="9" fill="#8b5a2b"/><path d="M12 24 q-5 -2 -6 2" stroke="#8b5a2b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 24 L49 12" stroke="#8b5a2b" stroke-width="7" stroke-linecap="round"/><circle cx="51" cy="11" r="6" fill="#9c6a35"/><ellipse cx="57" cy="13" rx="4.5" ry="3.2" fill="#9c6a35"/><circle cx="52" cy="9" r="1.1" fill="#1a1a1a"/><path d="M48 6 l-3 -7 m1.5 3.5 l-4 -1 M52 5 l2 -7 m-1 3.5 l4 -2" stroke="#d9c39a" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="8" rx="2.4" ry="1.3" fill="#7a4f25" transform="rotate(-30 46 8)"/><path d="M20 22 h16" stroke="#c0392b" stroke-width="3"/><circle cx="28" cy="22" r="1.6" fill="#ffd24d"/><circle cx="61.5" cy="13" r="1.6" fill="#2a1a10"/></g><g transform="translate(150,4)"><line class="lg" x1="16" y1="33" x2="16" y2="48" stroke="#5c3a1a" stroke-width="3" stroke-linecap="round"/><line class="lg lg2" x1="22" y1="33" x2="22" y2="48" stroke="#6e4522" stroke-width="3" stroke-linecap="round"/><line class="lg lg2" x1="38" y1="33" x2="38" y2="48" stroke="#5c3a1a" stroke-width="3" stroke-linecap="round"/><line class="lg" x1="44" y1="33" x2="44" y2="48" stroke="#6e4522" stroke-width="3" stroke-linecap="round"/><ellipse cx="30" cy="28" rx="18" ry="9" fill="#8b5a2b"/><path d="M12 24 q-5 -2 -6 2" stroke="#8b5a2b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 24 L49 12" stroke="#8b5a2b" stroke-width="7" stroke-linecap="round"/><circle cx="51" cy="11" r="6" fill="#9c6a35"/><ellipse cx="57" cy="13" rx="4.5" ry="3.2" fill="#9c6a35"/><circle cx="52" cy="9" r="1.1" fill="#1a1a1a"/><path d="M48 6 l-3 -7 m1.5 3.5 l-4 -1 M52 5 l2 -7 m-1 3.5 l4 -2" stroke="#d9c39a" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="8" rx="2.4" ry="1.3" fill="#7a4f25" transform="rotate(-30 46 8)"/><path d="M20 22 h16" stroke="#c0392b" stroke-width="3"/><circle cx="28" cy="22" r="1.6" fill="#ffd24d"/><circle class="nose" cx="61.5" cy="13" r="2.4" fill="#ff3b3b"/></g></svg>';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEY = 'sc_xmas_snow_off';
  var off = false; try { off = localStorage.getItem(KEY) === '1'; } catch (e) {}
  var isAr = function () { var l = ''; try { l = localStorage.getItem('sketchy_lang') || ''; } catch (e) {} return l === 'ar' || (document.documentElement.getAttribute('dir') || '') === 'rtl'; };

  // Reads the giveaway's public status straight from Firestore (no Firebase SDK needed on every page).
  // Elements with data-gw-show are shown only while it runs; data-gw-draw gets the draw date written in.
  function loadGiveaway(cb) {
    var url = 'https://firestore.googleapis.com/v1/projects/sketchy-chapters/databases/(default)/documents/giveaways/xmas2026';
    fetch(url).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (doc) {
      var f = (doc && doc.fields) || {};
      var val = function (k) { return f[k] && (f[k].stringValue || f[k].timestampValue) || ''; };
      var status = val('status') || 'none';
      var gw = { status: status, visible: ['open', 'paused', 'closed', 'live'].indexOf(status) !== -1,
                 drawAt: new Date(val('drawAt') || '2026-12-24T20:00:00+02:00') };
      window.SC_GIVEAWAY = gw;
      var paint = function () {
        var ar = isAr();
        var days = ar ? ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'] : ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
        var b = new Date(gw.drawAt.getTime() + 2 * 3600e3); // Beirut time (UTC+2 in winter)
        var h = b.getUTCHours(), mi = ('0' + b.getUTCMinutes()).slice(-2), h12 = (h % 12) || 12;
        var txt = days[b.getUTCDay()] + ' ' + b.getUTCDate() + '/' + (b.getUTCMonth() + 1) + ' · ' + h12 + ':' + mi + ' ' + (ar ? (h < 12 ? 'صباحًا' : 'مساءً') : (h < 12 ? 'AM' : 'PM'));
        document.querySelectorAll('[data-gw-draw]').forEach(function (el) { el.textContent = (ar ? 'سحب مباشر · ' : 'Live draw · ') + txt; });
      };
      document.querySelectorAll('[data-gw-show]').forEach(function (el) { if (gw.visible) { el.classList.remove('hidden'); el.style.display = ''; } else el.remove(); });
      if (gw.visible) { paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] }); }
      cb(gw);
    });
  }

  // ---------- styles ----------
  var css = document.createElement('style');
  css.textContent =
    '#xmasLights{position:fixed;top:0;left:0;right:0;height:18px;z-index:60;pointer-events:none;display:flex;justify-content:space-around;overflow:hidden}' +
    '#xmasLights:before{content:"";position:absolute;top:-8px;left:-2%;right:-2%;height:16px;border-bottom:2px solid rgba(40,60,40,.9);border-radius:0 0 50% 50%/0 0 100% 100%}' +
    '.xl{width:7px;height:11px;border-radius:50%;margin-top:4px;animation:xlBlink 1.6s infinite ease-in-out}' +
    '.xl:nth-child(4n+1){background:#ff4d4d;box-shadow:0 2px 10px #ff4d4d}' +
    '.xl:nth-child(4n+2){background:#ffd24d;box-shadow:0 2px 10px #ffd24d;animation-delay:.4s}' +
    '.xl:nth-child(4n+3){background:#4dff88;box-shadow:0 2px 10px #4dff88;animation-delay:.8s}' +
    '.xl:nth-child(4n+4){background:#4dc3ff;box-shadow:0 2px 10px #4dc3ff;animation-delay:1.2s}' +
    '@keyframes xlBlink{0%,100%{opacity:1}50%{opacity:.25;box-shadow:none}}' +
    '#xmasSnow{position:fixed;inset:0;width:100%;height:100%;z-index:45;pointer-events:none}' +
    '#xmasToggle{position:fixed;bottom:18px;left:18px;z-index:55;width:42px;height:42px;border-radius:50%;border:1px solid rgba(212,175,55,.45);background:rgba(18,18,22,.85);color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);transition:transform .2s}' +
    '#xmasToggle:hover{transform:scale(1.08)}' +
    '#xmasToast{position:fixed;bottom:72px;left:18px;text-align:right;z-index:55;background:rgba(18,18,22,.92);border:1px solid rgba(212,175,55,.45);color:#f3f4f6;padding:10px 14px;border-radius:14px;font-size:13px;font-weight:700;max-width:260px;opacity:0;transform:translateY(8px);transition:all .5s;pointer-events:none}' +
    '#xmasSanta{position:fixed;bottom:6px;left:0;z-index:44;pointer-events:none;width:230px;animation:santaMove 36s linear infinite}' +
    '#xmasSanta svg{width:100%;height:auto;display:block;animation:santaBob .6s ease-in-out infinite alternate}' +
    '@keyframes santaMove{0%{transform:translateX(-260px)}75%{transform:translateX(calc(100vw + 20px))}100%{transform:translateX(calc(100vw + 20px))}}' +
    '@keyframes santaBob{from{transform:translateY(0)}to{transform:translateY(-3px)}}' +
    '#xmasSanta .lg{transform-box:fill-box;transform-origin:top center;animation:legSwing .5s ease-in-out infinite alternate}' +
    '#xmasSanta .lg2{animation-delay:-.25s}' +
    '@keyframes legSwing{from{transform:rotate(18deg)}to{transform:rotate(-18deg)}}' +
    '#xmasSanta .nose{animation:noseGlow 1s ease-in-out infinite alternate}' +
    '@keyframes noseGlow{from{opacity:.6}to{opacity:1;filter:drop-shadow(0 0 4px #ff3b3b)}}' +
    '#xmasGround{position:fixed;left:0;right:0;bottom:0;height:10px;z-index:43;pointer-events:none;background:radial-gradient(ellipse at 10% 100%,#fff 40%,transparent 41%) 0 0/80px 20px repeat-x;opacity:.85}' +
    '.xstar{position:fixed;z-index:44;pointer-events:none;color:#ffd96a;font-size:10px;animation:twk 2.4s ease-in-out infinite}' +
    '@keyframes twk{0%,100%{opacity:.15;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}' +
    '@media (max-width:640px){#xmasSanta{width:150px}}' +
    '#xmasToast.show{opacity:1;transform:none}' +
    '#gwPromo{position:fixed;bottom:20px;right:20px;z-index:56;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#2a2216,#121216);border:2px solid #e9c55a;box-shadow:0 6px 24px rgba(0,0,0,.5),0 0 18px rgba(233,197,90,.35);text-decoration:none;transition:transform .2s}' +
    '#gwPromo:hover{transform:scale(1.08)}#gwPromo svg{width:30px;height:30px}' +
    '#gwPromo:before{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid rgba(233,197,90,.55);animation:gwRing 2s ease-out infinite}' +
    '@keyframes gwRing{from{transform:scale(.9);opacity:1}to{transform:scale(1.35);opacity:0}}' +
    '#gwPromo .gl{position:absolute;right:72px;top:50%;transform:translateY(-50%);white-space:nowrap;background:rgba(18,18,22,.95);border:1px solid rgba(233,197,90,.5);color:#fff;font:800 13px Cairo,Tajawal,sans-serif;padding:8px 12px;border-radius:12px;opacity:0;pointer-events:none;transition:opacity .2s}' +
    '#gwPromo .gl b{color:#e9c55a}#gwPromo:hover .gl,#gwPromo:focus .gl{opacity:1}' +
    '@media (prefers-reduced-motion:reduce){#gwPromo:before{animation:none;opacity:.6}}' +
    '@media (max-width:640px){#gwPromo{bottom:76px;right:14px;width:54px;height:54px}}';
  document.head.appendChild(css);

  function init() {
    // ---------- lights ----------
    if (!reduced) {
      var lights = document.createElement('div');
      lights.id = 'xmasLights';
      var n = Math.max(12, Math.round(window.innerWidth / 45));
      for (var i = 0; i < n; i++) { var b = document.createElement('span'); b.className = 'xl'; lights.appendChild(b); }
      document.body.appendChild(lights);
    }


    // ---------- Santa with reindeer walking along the bottom ----------
    if (!reduced) {
      var ground = document.createElement('div'); ground.id = 'xmasGround'; document.body.appendChild(ground);
      var santa = document.createElement('div'); santa.id = 'xmasSanta';
      santa.innerHTML = SANTA_SVG;
      document.body.appendChild(santa);
      var starPos = [[6,8],[18,5],[33,10],[52,6],[67,9],[81,5],[93,8]];
      starPos.forEach(function (p, i) {
        var st = document.createElement('span'); st.className = 'xstar'; st.textContent = '✦';
        st.style.left = p[0] + '%'; st.style.top = (26 + p[1] * 2) + 'px'; st.style.animationDelay = (i * 0.37) + 's';
        document.body.appendChild(st);
      });
    }

    // ---------- snow ----------
    var canvas = document.createElement('canvas');
    canvas.id = 'xmasSnow';
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d'), W = 0, H = 0, flakes = [], running = false, raf = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.round(Math.min(160, (W * H) / 9000));
      while (flakes.length < target) flakes.push(newFlake(true));
      flakes.length = target;
    }
    function newFlake(anywhere) {
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -10, r: 1 + Math.random() * 2.6,
               s: 0.4 + Math.random() * 1.1, w: Math.random() * Math.PI * 2, o: 0.45 + Math.random() * 0.5 };
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s; f.w += 0.012; f.x += Math.sin(f.w) * 0.5;
        if (f.y > H + 5) { flakes[i] = newFlake(false); continue; }
        if (f.x > W + 5) f.x = -5; else if (f.x < -5) f.x = W + 5;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
        ctx.fillStyle = 'rgba(255,255,255,' + f.o + ')'; ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (running || off || reduced) return; running = true; canvas.style.display = 'block'; resize(); raf = requestAnimationFrame(frame); }
    function stop() { running = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); canvas.style.display = 'none'; }

    window.addEventListener('resize', function () { if (running) resize(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); running = false; } else start(); });

    // ---------- toggle button ----------
    var btn = document.createElement('button');
    btn.id = 'xmasToggle'; btn.type = 'button';
    function label() {
      btn.textContent = off ? '🎄' : '❄️';
      btn.title = off ? (isAr() ? 'تشغيل الثلج' : 'Turn snow on') : (isAr() ? 'إيقاف الثلج' : 'Turn snow off');
      btn.setAttribute('aria-label', btn.title);
    }
    btn.addEventListener('click', function () {
      off = !off; try { localStorage.setItem(KEY, off ? '1' : '0'); } catch (e) {}
      off ? stop() : start(); label();
    });
    label();
    if (!reduced) document.body.appendChild(btn);
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] });

    // ---------- giveaway: gift icon + page banners, driven by the giveaway's status ----------
    if (GIVEAWAY_PROMO) loadGiveaway(function (gw) {
      if (!gw.visible || page === 'giveaway.html') return;
      var gp = document.createElement('a'); gp.id = 'gwPromo'; gp.href = 'giveaway.html';
      var paintPromo = function () {
        var lbl = isAr() ? 'Giveaway 2027 — شارك مجانًا' : 'Giveaway 2027 — enter free';
        gp.setAttribute('aria-label', lbl); gp.title = lbl;
        gp.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#e9c55a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/>' +
          '<path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>' +
          '<span class="gl">' + (isAr() ? '<b>Giveaway 2027</b> — شارك مجانًا' : '<b>Giveaway 2027</b> — enter free') + '</span>';
      };
      paintPromo(); document.body.appendChild(gp);
      new MutationObserver(paintPromo).observe(document.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] });
    });

    // ---------- greeting (once per visit) ----------
    var seen = false; try { seen = sessionStorage.getItem('sc_xmas_hi') === '1'; } catch (e) {}
    if (!seen) {
      var t = document.createElement('div'); t.id = 'xmasToast';
      var newYear = (m === 0) ? now.getFullYear() : now.getFullYear() + 1;
      t.innerHTML = '<div dir="rtl" style="font-size:14px">🎄 ميلاد مجيد وسنة ' + newYear + ' سعيدة من Sketchy Chapters</div><div dir="ltr" style="font-size:11px;opacity:.7;margin-top:3px">Merry Christmas &amp; Happy ' + newYear + '</div>';
      document.body.appendChild(t);
      setTimeout(function () { t.classList.add('show'); }, 1500);
      setTimeout(function () { t.classList.remove('show'); }, 7000);
      try { sessionStorage.setItem('sc_xmas_hi', '1'); } catch (e) {}
    }

    start();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
