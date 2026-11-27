(function(){
  var root = document.documentElement;
  var stored;
  try { stored = localStorage.getItem('dereksci-language'); } catch(e) {}
  var lang = ['kk', 'ru', 'en'].indexOf(stored) >= 0 ? stored : 'kk';

  var storedTheme;
  try { storedTheme = localStorage.getItem('dereksci-landing-theme'); } catch(e) {}
  var theme = storedTheme === 'light' ? 'light' : 'dark';
  function applyTheme(t){
    root.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#ffffff' : '#0a0d14');
    var toggle = document.getElementById('themeToggle');
    if (toggle) toggle.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
  }
  applyTheme(theme);
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle){
    themeToggle.addEventListener('click', function(){
      theme = theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('dereksci-landing-theme', theme); } catch(e) {}
      applyTheme(theme);
    });
  }
  function apply(l){
    lang = l;
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    document.title = l === 'ru' ? 'DerekSci — наука Казахстана' : (l === 'en' ? 'DerekSci — Research in Kazakhstan' : 'DerekSci — Қазақстан ғылымы');
    document.querySelectorAll('[data-set-lang]').forEach(function(btn){
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === l ? 'true' : 'false');
    });
    var input = document.getElementById('heroSearchInput');
    if (input) { input.placeholder = input.getAttribute('data-ph-' + l); }
  }
  apply(lang);
  document.querySelectorAll('[data-set-lang]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var l = btn.getAttribute('data-set-lang');
      try { localStorage.setItem('dereksci-language', l); } catch(e) {}
      apply(l);
    });
  });

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('is-visible'); });
  }

  function animateCount(el){
    var target = parseInt(el.getAttribute('data-count'), 10);
    var numberLocale = lang === 'en' ? 'en-US' : (lang === 'kk' ? 'kk-KZ' : 'ru-RU');
    if (!target || reduceMotion){ el.textContent = target ? target.toLocaleString(numberLocale) : el.textContent; return; }
    var start = performance.now(), dur = 900;
    function tick(now){
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString(numberLocale);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window){
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){ animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function(el){ cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  var heroForm = document.getElementById('heroSearchForm');
  if (heroForm){
    heroForm.addEventListener('submit', function(e){
      e.preventDefault();
      var q = document.getElementById('heroSearchInput').value.trim();
      window.location.href = q ? 'index.html?q=' + encodeURIComponent(q) : 'index.html';
    });
  }

  var utilityEl = document.getElementById('navLinksUtility');
  var navRightEl = document.querySelector('.nav-right');
  var navLinksEl = document.getElementById('navLinks');
  if (utilityEl && navRightEl && navLinksEl){
    var desktopQuery = window.matchMedia('(min-width:861px)');
    function placeUtility(){
      if (desktopQuery.matches){
        navRightEl.insertBefore(utilityEl, navRightEl.firstChild);
      } else {
        navLinksEl.appendChild(utilityEl);
      }
    }
    placeUtility();
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', placeUtility);
    else desktopQuery.addListener(placeUtility);
  }

  var burger = document.getElementById('navBurger');
  var navLinks = document.getElementById('navLinks');
  if (burger && navLinks){
    function closeMenu(){
      burger.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('is-open');
    }
    burger.addEventListener('click', function(){
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', open ? 'false' : 'true');
      navLinks.classList.toggle('is-open', !open);
    });
    navLinks.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') closeMenu();
    });
  }

  var demoRoot = document.getElementById('searchDemo');
  var demoBtn = document.getElementById('demoPlayBtn');
  var demoOverlay = document.getElementById('demoOverlay');
  var demoImg = document.getElementById('searchDemoImg');
  var demoTyped = document.getElementById('demoTyped');
  if (demoRoot && demoBtn && demoOverlay && demoImg && demoTyped){
    var demoQuery = lang === 'en' ? 'linguistics' : (lang === 'ru' ? 'филология' : 'филология');
    var demoRunning = false;
    var demoLoopTimer = null;
    var demoTypeTimer = null;
    var demoVisible = false;

    function finishDemo(replay){
      demoOverlay.classList.remove('is-active');
      setTimeout(function(){
        demoOverlay.hidden = true;
        demoImg.style.filter = '';
        demoImg.style.transform = '';
        demoBtn.classList.remove('is-hidden');
        demoRunning = false;
        if (replay && demoVisible && !reduceMotion){
          demoLoopTimer = setTimeout(playDemo, 1600);
        }
      }, 260);
    }
    function playDemo(autoLoop){
      if (demoRunning) return;
      demoQuery = lang === 'en' ? 'linguistics' : 'филология';
      demoRunning = true;
      demoBtn.classList.add('is-hidden');
      demoImg.style.filter = 'blur(2px) brightness(0.85)';
      demoImg.style.transform = 'scale(1.015)';
      demoTyped.textContent = '';
      demoOverlay.hidden = false;
      requestAnimationFrame(function(){ demoOverlay.classList.add('is-active'); });
      if (reduceMotion){
        demoTyped.textContent = demoQuery;
        setTimeout(function(){ finishDemo(false); }, 700);
        return;
      }
      var i = 0;
      demoTypeTimer = setInterval(function(){
        i++;
        demoTyped.textContent = demoQuery.slice(0, i);
        if (i >= demoQuery.length){
          clearInterval(demoTypeTimer);
          setTimeout(function(){ finishDemo(true); }, 700);
        }
      }, 85);
    }
    demoBtn.addEventListener('click', function(){ playDemo(false); });

    // Auto-plays once the demo scrolls into view, loops gently while visible,
    // and stops the moment it scrolls off-screen (no product video exists yet —
    // see HeroDemoVideo note in the reply for what a recorded clip should show).
    if (reduceMotion){
      demoTyped.textContent = demoQuery;
    } else if ('IntersectionObserver' in window){
      var demoIO = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          demoVisible = entry.isIntersecting;
          if (demoVisible && !demoRunning && !demoLoopTimer){
            demoLoopTimer = setTimeout(function(){ demoLoopTimer = null; playDemo(true); }, 500);
          } else if (!demoVisible){
            clearTimeout(demoLoopTimer);
            demoLoopTimer = null;
          }
        });
      }, { threshold: 0.5 });
      demoIO.observe(demoRoot);
    }
  }
})();
