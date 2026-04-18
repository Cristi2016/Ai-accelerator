(function () {
  'use strict';

  // ── Theme Toggle ──────────────────────────────────────────
  var html = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');

  function initTheme() {
    var saved = localStorage.getItem('taxata-theme');
    var preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    html.dataset.theme = saved || preferred;
  }

  themeBtn.addEventListener('click', function () {
    var next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    localStorage.setItem('taxata-theme', next);
  });

  initTheme();

  // ── Scroll Reveal ─────────────────────────────────────────
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');

  if (!prefersReduced && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ── Counter Animation ─────────────────────────────────────
  function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

  function animateCounter(el, target, duration) {
    var start = performance.now();
    var prefix = el.dataset.prefix || '';
    var suffix = el.dataset.suffix || '';
    function step(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var value = Math.round(easeOutQuart(progress) * target);
      el.textContent = prefix + value.toLocaleString('ro-RO') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counterEls = document.querySelectorAll('[data-count]');
  if (counterEls.length && !prefersReduced && 'IntersectionObserver' in window) {
    counterEls.forEach(function (el) {
      var counterObs = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          animateCounter(el, parseInt(el.dataset.count, 10), 2000);
          counterObs.disconnect();
        }
      }, { threshold: 0.5 });
      counterObs.observe(el);
    });
  } else {
    counterEls.forEach(function (el) {
      var prefix = el.dataset.prefix || '';
      var suffix = el.dataset.suffix || '';
      el.textContent = prefix + parseInt(el.dataset.count, 10).toLocaleString('ro-RO') + suffix;
    });
  }

  // ── Form Validation ───────────────────────────────────────
  var form = document.getElementById('register-form');
  var usernameInput = document.getElementById('username');
  var emailInput = document.getElementById('email');
  var bankruptcySelect = document.getElementById('bankruptcy-type');
  var passwordInput = document.getElementById('password');
  var formStatus = document.getElementById('form-status');

  function setError(id, msg) { document.getElementById(id).textContent = msg; }
  function clearError(id) { document.getElementById(id).textContent = ''; }
  function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;

    clearError('username-error');
    clearError('email-error');
    clearError('bankruptcy-error');
    clearError('password-error');
    formStatus.textContent = '';
    formStatus.className = 'form__status';

    if (usernameInput.value.trim().length < 2) {
      setError('username-error', 'Numele utilizatorului trebuie să aibă cel puțin 2 caractere.');
      valid = false;
    }

    if (!isValidEmail(emailInput.value.trim())) {
      setError('email-error', 'Introduceți o adresă de email validă pentru notificările noastre de urgență.');
      valid = false;
    }

    if (!bankruptcySelect.value) {
      setError('bankruptcy-error', 'Selectați tipul falimentului pentru a continua procesul.');
      valid = false;
    }

    if (passwordInput.value.length < 8) {
      setError('password-error', 'Parola trebuie să conțină minim 8 caractere (din care 4 pot fi lacrimi).');
      valid = false;
    }

    if (valid) {
      formStatus.className = 'form__status form__status--success';
      formStatus.textContent = 'Sentința a fost semnată cu succes. Vă așteptăm să nu mai aveți nimic. Procesul de extragere începe în 3... 2... 1...';
      form.reset();
    }
  });

  // ── Hamburger Menu ────────────────────────────────────────
  var hamburger = document.getElementById('nav-hamburger');
  var navEl = document.querySelector('.nav');

  hamburger.addEventListener('click', function () {
    var isOpen = navEl.classList.toggle('nav--open');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.querySelectorAll('.nav__links a').forEach(function (link) {
    link.addEventListener('click', function () {
      navEl.classList.remove('nav--open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // ── Calculator ────────────────────────────────────────────
  var calcIncome = document.getElementById('calc-income');
  var calcOptimism = document.getElementById('calc-optimism');
  var calcOptimismVal = document.getElementById('calc-optimism-val');
  var calcOptimismNote = document.getElementById('calc-optimism-note');
  var calcSubmit = document.getElementById('calc-submit');
  var calcResult = document.getElementById('calc-result');
  var calcBreakdown = document.getElementById('calc-breakdown');
  var calcTotal = document.getElementById('calc-total');
  var calcVerdict = document.getElementById('calc-verdict');

  var verdicts = [
    'Algoritmul nostru a detectat un excedent periculos de 0 RON. Am corectat eroarea. Vă mulțumim pentru înțelegere.',
    'Conform Protocoalelor Fiscale în vigoare, suma de 450 RON reprezintă „contribuția dumneavoastră la fericirea generală a bugetului de stat." Lăsați ceasul la recepție.',
    'Analiza indică o tentativă de a păstra bani personali. Am aplicat penalitatea standard. Situația este acum sub control.',
    'Felicitări! Ați atins Zen Financiar — starea în care nu mai ai nimic de pierdut și, prin urmare, ești complet liber.'
  ];

  calcOptimism.addEventListener('input', function () {
    calcOptimismVal.textContent = this.value;
    calcOptimismNote.textContent = parseInt(this.value) > 5
      ? 'Taxa pe Speranță Neîntemeiată activată (+15% redistribuire suplimentară).'
      : '';
  });

  calcSubmit.addEventListener('click', function () {
    var income = parseInt(calcIncome.value) || 0;
    var optimism = parseInt(calcOptimism.value);
    var hasSperanта = optimism > 5;

    var existenta = Math.round(income * 0.41);
    var spatiu    = Math.round(income * 0.12);
    var procesare = Math.round(income * 0.07);
    var speranта  = hasSperanта ? Math.round(income * 0.15) : 0;
    var subtotal  = income - existenta - spatiu - procesare - speranта;
    var penalitate = subtotal + 450;

    var rows = [
      ['Venit net declarat', '+' + income.toLocaleString('ro-RO') + ' RON', false],
      ['Impozit pe Existență în Spațiul Fiscal (41%)', '−' + existenta.toLocaleString('ro-RO') + ' RON', true],
      ['Taxa de Ocupare Spațiu Public (12%)', '−' + spatiu.toLocaleString('ro-RO') + ' RON', true],
      ['Comision Procesare Bani Personali (7%)', '−' + procesare.toLocaleString('ro-RO') + ' RON', true]
    ];

    if (hasSperanта) {
      rows.push(['Taxa pe Speranță Neîntemeiată (15%)', '−' + speranта.toLocaleString('ro-RO') + ' RON', true]);
    }

    rows.push(
      ['Subtotal disponibil', subtotal.toLocaleString('ro-RO') + ' RON', subtotal < 0],
      ['Penalitate pentru Balanță Pozitivă*', '−' + penalitate.toLocaleString('ro-RO') + ' RON', true]
    );

    calcBreakdown.innerHTML = rows.map(function (r) {
      return '<li>' +
        '<span class="calc__row-label">' + r[0] + '</span>' +
        '<span class="calc__row-value ' + (r[2] ? 'calc__row-value--neg' : 'calc__row-value--pos') + '">' + r[1] + '</span>' +
        '</li>';
    }).join('');

    calcTotal.textContent = 'TOTAL: −450 RON  ·  Ești deja dator cu 450 RON';
    calcVerdict.textContent = verdicts[Math.floor(Math.random() * verdicts.length)] +
      (income === 0 ? ' (Nota: și fără venituri tot ieșiți pe minus — este un sistem consistent.)' : '');

    calcResult.hidden = false;
    setTimeout(function () { calcResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 80);
  });

  // ── Easter Egg — 5 click-uri pe logo ─────────────────────
  var logoTrigger = document.getElementById('logo-trigger');
  var clickCount = 0;
  var clickTimer = null;
  var dialog = document.getElementById('easter-egg');
  var dialogClose = document.getElementById('easter-egg-close');

  logoTrigger.addEventListener('click', function (e) {
    e.preventDefault();
    clickCount++;
    clearTimeout(clickTimer);

    if (clickCount >= 5) {
      clickCount = 0;
      if (dialog.showModal) dialog.showModal();
    } else {
      clickTimer = setTimeout(function () { clickCount = 0; }, 2000);
    }
  });

  dialogClose.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  // ── Anchor scroll — evită eroarea file:// hash navigation ─
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var hash = this.getAttribute('href');
      if (!hash || hash === '#') { e.preventDefault(); return; }
      var target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
