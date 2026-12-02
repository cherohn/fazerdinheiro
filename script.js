/* Udicode Studio — comportamento do site.
   O conteúdo das listas vem de orbita.config.js (window.ORBITA_CONFIG). */
(function () {
  'use strict';

  var C = window.ORBITA_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var icon = function (id, size, stroke) {
    return '<svg class="icon" width="' + size + '" height="' + size + '" stroke-width="' + stroke + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  };
  var checkList = function (items) {
    return '<ul class="check-list">' + (items || []).map(function (t) {
      return '<li>' + icon('check', 16, 3) + '<span>' + esc(t) + '</span></li>';
    }).join('') + '</ul>';
  };
  var reduceMotion = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var initials = function (name) {
    var p = String(name || '').trim().split(/\s+/);
    return ((p[0] || '').charAt(0) + (p.length > 1 ? p[p.length - 1].charAt(0) : '')).toUpperCase();
  };
  var firstName = function (name) { return String(name || '').trim().split(/\s+/)[0]; };
  var listPt = function (arr) {
    return arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' e ' + arr[arr.length - 1];
  };
  var priceValue = function (s) {
    var m = String(s || '').match(/[\d.]+,\d{2}/);
    return m ? parseFloat(m[0].replace(/\./g, '').replace(',', '.')) : null;
  };

  var brand = C.brand || {};
  var contact = C.contact || {};
  var team = C.team || [];
  var services = C.services || [];
  var cp = C.customProject || {};
  var showPrices = C.showPrices !== false;
  var serviceById = function (id) {
    if (cp.id === id) return cp;
    return services.filter(function (s) { return s.id === id; })[0];
  };

  function waLink(text) {
    return 'https://wa.me/' + (contact.whatsapp || '') + '?text=' + encodeURIComponent(text);
  }
  function quoteText(name) {
    return 'Olá, Udicode Studio! Quero um orçamento de: ' + name + '.';
  }

  /* ── marca, lugar, ano, contatos ──────────────────── */
  if (brand.name) $$('[data-brand-name]').forEach(function (el) {
    /* Logotipo: primeira palavra em 800, o resto em 400 ("Udicode Studio"). */
    if (el.hasAttribute('data-wordmark')) {
      var parts = brand.name.split(' ');
      el.innerHTML = '<b>' + esc(parts[0]) + '</b>' + (parts.length > 1 ? ' <span class="wordmark-rest">' + esc(parts.slice(1).join(' ')) + '</span>' : '');
    } else el.textContent = brand.name;
  });
  if (brand.place) $$('[data-place]').forEach(function (el) { el.textContent = brand.place; });
  if (brand.year) $$('[data-year]').forEach(function (el) { el.textContent = brand.year; });

  $$('[data-wa-contact]').forEach(function (a) { a.href = waLink('Olá, Udicode Studio! Gostaria de solicitar um orçamento.'); });
  if (contact.whatsappCta) $('[data-wa-label]').textContent = contact.whatsappCta;
  var mail = $('[data-mail]');
  mail.href = 'mailto:' + (contact.email || '') + '?subject=' + encodeURIComponent('Pedido de orçamento');
  mail.textContent = contact.email || '';
  if (contact.responder) { $('[data-responder]').textContent = contact.responder; $('[data-responder]').hidden = false; }

  var social = (C.social || []).filter(function (s) { return s && s.url; });
  if (social.length) {
    $('[data-social]').innerHTML = social.map(function (s) {
      return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + icon('external', 14, 2.25) + '</a>';
    }).join('');
    $('[data-social-row]').hidden = false;
  }

  /* ── navegação ────────────────────────────────────── */
  var navLinks = [
    ['#servicos', 'Serviços'], ['#monte', 'Montar projeto'], ['#como-funciona', 'Como funciona'],
    ['#faq', 'Dúvidas'], ['#contato', 'Contato']
  ];
  var footerLinks = [
    ['#quem-somos', 'Quem somos'], ['#servicos', 'Serviços'], ['#pacotes', 'Níveis de escopo'], ['#monte', 'Montar projeto'],
    ['#como-funciona', 'Como funciona'], ['#faq', 'Dúvidas'], ['#contato', 'Contato']
  ];
  var linksHtml = navLinks.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('');
  $('[data-nav]').innerHTML = linksHtml;
  $('[data-nav-mobile]').innerHTML = linksHtml;
  $('[data-nav-footer]').innerHTML = footerLinks.map(function (l) { return '<li><a href="' + l[0] + '">' + l[1] + '</a></li>'; }).join('');

  var menuBtn = $('[data-menu-toggle]');
  var mobileNav = $('#menu-movel');
  function setMenu(open) {
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open) { var first = $('a', mobileNav); if (first) first.focus(); }
  }
  menuBtn.addEventListener('click', function () { setMenu(mobileNav.hidden); });
  mobileNav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) {
    if (mobileNav.hidden) return;
    if (mobileNav.contains(e.target) || menuBtn.contains(e.target)) return;
    setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !mobileNav.hidden) { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia('(min-width: 1080px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });

  /* Marca no menu a seção que está na tela. */
  if ('IntersectionObserver' in window) {
    var navTargets = navLinks.map(function (l) { return document.querySelector(l[0]); }).filter(Boolean);
    var setCurrent = function (id) {
      $$('[data-nav] a, [data-nav-mobile] a').forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    };
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setCurrent(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    navTargets.forEach(function (el) { navIo.observe(el); });
    var heroIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setCurrent(''); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    ['#inicio', '#quem-somos', '#pacotes'].forEach(function (s) { var el = $(s); if (el) heroIo.observe(el); });
  }

  /* ── tema claro/escuro ────────────────────────────── */
  var themeBtn = $('[data-theme-toggle]');
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var label = t === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
    try { localStorage.setItem('orbita-theme-v2', t); } catch (e) {}
  }
  applyTheme(currentTheme());
  themeBtn.addEventListener('click', function () { applyTheme(currentTheme() === 'dark' ? 'light' : 'dark'); });

  /* ── primeira tela: equipe e ficha de exemplo ─────── */
  $('[data-hero-team]').innerHTML = team.map(function (m) { return '<li>' + esc(initials(m.name)) + '</li>'; }).join('');
  if (team.length) {
    $('[data-hero-team-text]').textContent =
      listPt(team.map(function (m) { return firstName(m.name); })) + ' cuidam do seu projeto do começo ao fim. Sem intermediários.';
  }

  var ex = serviceById(C.heroExample) || services[0];
  if (ex) {
    $('[data-hero-spec]').innerHTML =
      '<p class="spec-label">Serviço</p><p class="spec-title">' + esc(ex.name) + '</p>' +
      '<dl class="spec-grid">' +
        '<div><dt>Referência</dt><dd class="spec-price">' + (ex.pricePrefix && showPrices ? '<small>' + esc(ex.pricePrefix) + '</small>' : '') +
          esc(showPrices && ex.price ? ex.price : 'A definir na proposta') + '</dd></div>' +
        '<div><dt>Prazo estimado</dt><dd class="spec-deadline">' + esc(ex.deadline || 'A combinar') + '</dd></div>' +
      '</dl>' +
      '<div class="spec-sec"><p class="spec-label">Inclui</p>' + checkList(ex.includes) + '</div>' +
      '<div class="spec-sec"><p class="spec-label">Quem faz</p><ul class="spec-team">' +
        team.map(function (m) {
          return '<li><span class="ini" aria-hidden="true">' + esc(initials(m.name)) + '</span><span><strong>' + esc(m.name) + '</strong>' + esc(m.role) + '</span></li>';
        }).join('') + '</ul></div>';
  }

  /* ── equipe ───────────────────────────────────────── */
  $('[data-team]').innerHTML = team.map(function (m) {
    return '<li><div class="info"><p class="name">' + esc(m.name) + '</p><p class="role">' + esc(m.role) + '</p></div></li>';
  }).join('');

  /* ── serviços, sob medida e premium ───────────────── */
  function meta(sv, deadlineTitle) {
    var price = showPrices && sv.price ? sv.price : 'A definir na proposta';
    var prefix = showPrices && sv.price && sv.pricePrefix ? '<span class="price-prefix">' + esc(sv.pricePrefix) + '</span>' : '';
    return '<dl class="meta"><div><dt>Referência</dt><dd>' + prefix + '<span class="price">' + esc(price) + '</span></dd></div>' +
      '<div><dt>' + deadlineTitle + '</dt><dd class="deadline">' + esc(sv.deadline || 'A combinar') + '</dd></div></dl>';
  }
  /* Botão "Pedir orçamento": abre o WhatsApp com o serviço já escrito. */
  function quoteBtn(name, cls) {
    return '<a class="btn ' + cls + '" href="' + esc(waLink(quoteText(name))) + '" target="_blank" rel="noopener"' +
      ' aria-label="Pedir orçamento de ' + esc(name) + ' pelo WhatsApp">Pedir orçamento ' + icon('chat', 16, 2.25) + '</a>';
  }

  if (C.servicesNote) { $('[data-services-note]').textContent = C.servicesNote; $('[data-services-note]').hidden = false; }

  $('[data-services]').innerHTML = services.map(function (s) {
    return '<article class="service">' +
      '<div class="service-top"><span class="kicker">' + esc(s.kicker) + '</span></div>' +
      '<h3>' + esc(s.name) + '</h3><p class="desc">' + esc(s.description) + '</p>' +
      checkList(s.includes) + meta(s, 'Prazo') + quoteBtn(s.name, 'btn-primary btn-block') + '</article>';
  }).join('');

  /* Carrossel dos serviços no celular: contador e setas. No computador a grade fica normal. */
  var track = $('[data-services]');
  var cards = $$('.service', track);
  var counter = $('[data-services-count]');
  var step = function () { return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth; };
  var current = function () { return Math.min(cards.length - 1, Math.max(0, Math.round(track.scrollLeft / (step() || 1)))); };
  var updateCount = function () {
    var i = current();
    counter.textContent = (i + 1) + ' de ' + cards.length;
    $('[data-services-prev]').disabled = i === 0;
    $('[data-services-next]').disabled = i === cards.length - 1;
  };
  var goTo = function (i) { track.scrollTo({ left: i * step(), behavior: reduceMotion() ? 'auto' : 'smooth' }); };
  var scrollTimer;
  track.addEventListener('scroll', function () { clearTimeout(scrollTimer); scrollTimer = setTimeout(updateCount, 60); }, { passive: true });
  $('[data-services-prev]').addEventListener('click', function () { goTo(current() - 1); });
  $('[data-services-next]').addEventListener('click', function () { goTo(current() + 1); });
  track.addEventListener('keydown', function (e) {
    if (e.target !== track) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
  });
  updateCount();

  if (cp.kicker) $('[data-custom-kicker]').textContent = cp.kicker;
  if (cp.name) $('[data-custom-name]').textContent = cp.name;
  $('[data-custom]').innerHTML =
    '<p class="desc">' + esc(cp.description) + '</p>' + checkList(cp.includes) + meta(cp, 'Prazo') + quoteBtn(cp.name, 'btn-primary');

  var premiumName = function (p) { return p.name + ' (complemento Premium)'; };
  $('[data-premium]').innerHTML = (C.premium || []).map(function (p) {
    return '<div class="premium-card"><div class="premium-card-top"><h5>' + esc(p.name) + '</h5><span class="badge-premium">Premium</span></div>' +
      '<p class="desc">' + esc(p.description) + '</p><ul>' + (p.includes || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
      quoteBtn(premiumName(p), 'btn-secondary') + '</div>';
  }).join('');

  /* ── níveis de escopo e opcionais ─────────────────── */
  $('[data-packages]').innerHTML = (C.packages || []).map(function (pk) {
    var linked = (pk.services || []).map(serviceById).filter(Boolean);
    var prices = linked.map(function (s) { return { s: s, v: priceValue(s.price) }; }).filter(function (x) { return x.v != null; });
    prices.sort(function (a, b) { return a.v - b.v; });
    var ref = showPrices && prices.length
      ? '<span class="price-prefix">a partir de</span><span class="price">' + esc(prices[0].s.price.split(' a ')[0]) + '</span>'
      : '<span class="price">A definir na proposta</span>';
    var names = linked.map(function (s) { return s.shortName || s.name; });
    return '<div class="package"><h3>' + esc(pk.name) + '</h3>' +
      '<p class="muted">' + esc(pk.tagline) + '</p><ul>' +
      (pk.items || []).map(function (it) { return '<li>' + icon('check', 16, 3) + esc(it) + '</li>'; }).join('') + '</ul>' +
      '<dl class="meta package-meta"><div><dt>Serviços</dt><dd class="deadline">' + esc(listPt(names)) + '</dd></div>' +
      '<div><dt>Referência</dt><dd>' + ref + '</dd></div></dl>' +
      quoteBtn('nível ' + pk.name + ' (' + listPt(names) + ')', 'btn-secondary btn-block') + '</div>';
  }).join('');

  var modules = C.modules || [];
  var moduleById = function (id) { return modules.filter(function (m) { return m.id === id; })[0]; };
  $('[data-optionals]').innerHTML = (C.optionals || []).map(moduleById).filter(Boolean).map(function (m) {
    return '<li><a href="#monte" data-preselect="' + esc(m.id) + '" aria-label="Montar projeto com ' + esc(m.name) + '">' +
      icon('plus', 14, 2.75) + esc(m.name) + '</a></li>';
  }).join('');

  /* ── monte seu projeto ────────────────────────────── */
  var needs = C.needs || [];
  var need = null;
  var picked = {};

  $('[data-needs]').innerHTML = needs.map(function (n) {
    return '<label class="need"><input type="radio" name="need" value="' + esc(n.id) + '">' +
      '<span class="dot" aria-hidden="true"></span><span class="need-name">' + esc(n.name) + '</span></label>';
  }).join('');

  $('[data-modules]').innerHTML = modules.map(function (m) {
    return '<button type="button" class="module" role="checkbox" aria-checked="false" data-module="' + esc(m.id) + '">' +
      '<span class="box" aria-hidden="true">' + icon('check', 14, 3.5) + '</span>' +
      '<span class="text"><span class="name">' + esc(m.name) + '</span><span class="hint">' + esc(m.hint) + '</span>' +
      (m.premium ? '<span class="badge-premium">Premium</span>' : '') + '</span></button>';
  }).join('');

  var builderLinks = [$('[data-builder-link]'), $('[data-bar-link]')];
  var reason = $('[data-builder-reason]');
  var about = $('[data-about]');

  function renderBuilder() {
    var list = modules.filter(function (m) { return picked[m.id]; });
    var n = needs.filter(function (x) { return x.id === need; })[0];
    var has = !!n;
    var any = has || list.length > 0;

    $$('[data-module]').forEach(function (b) { b.setAttribute('aria-checked', picked[b.getAttribute('data-module')] ? 'true' : 'false'); });
    $$('[data-needs] input').forEach(function (r) { r.checked = r.value === need; });

    var count = list.length === 1 ? '1 módulo' : list.length + ' módulos';
    var status = has ? n.service + (list.length ? ' · ' + count : '') : (list.length ? count + ', falta o passo 1' : 'Nada escolhido ainda');
    $('[data-picked-count]').textContent = status;
    $('[data-bar-count]').textContent = status;

    $('[data-picked-wrap]').hidden = !any;
    $('[data-picked-empty]').hidden = any;
    $('[data-message-wrap]').hidden = !has;
    $('[data-picked]').innerHTML = (has ? '<li class="is-need">' + esc(n.service) + '</li>' : '') +
      list.map(function (m) { return '<li>' + esc(m.name) + '</li>'; }).join('');

    var lines = ['Olá, Udicode Studio! Preciso de: ' + (has ? n.service : '') + '.'];
    if (list.length) {
      lines.push('', 'Quero incluir:');
      list.forEach(function (m) { lines.push('• ' + m.name + (m.premium ? ' (Premium)' : '')); });
    }
    var aboutText = about.value.trim();
    if (aboutText) lines.push('', 'Sobre o meu negócio: ' + aboutText + '.');
    lines.push('', 'Podemos conversar sobre o escopo e o orçamento?');
    var msg = lines.join('\n');
    $('[data-message]').textContent = msg;

    builderLinks.forEach(function (link) {
      if (has) { link.href = waLink(msg); link.removeAttribute('aria-disabled'); }
      else { link.href = '#monte'; link.setAttribute('aria-disabled', 'true'); }
    });
    reason.hidden = has;
  }

  $('[data-needs]').addEventListener('change', function (e) {
    if (e.target.name === 'need') { need = e.target.value; renderBuilder(); }
  });
  $('[data-modules]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-module]');
    if (!b) return;
    var id = b.getAttribute('data-module');
    picked[id] = !picked[id];
    renderBuilder();
  });
  about.addEventListener('input', renderBuilder);
  $('[data-clear]').addEventListener('click', function () {
    picked = {}; need = null; about.value = ''; renderBuilder();
    var first = $('[data-needs] input'); if (first) first.focus();
  });
  /* Envio bloqueado: continua focável, explica o motivo e leva ao passo 1. */
  builderLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (link.getAttribute('aria-disabled') !== 'true') return;
      e.preventDefault();
      reason.textContent = 'Para enviar, escolha no passo 1 o que você precisa.';
      var first = $('[data-needs] input');
      if (first) {
        first.closest('.builder-step').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
        first.focus({ preventScroll: true });
      }
    });
  });
  /* Opcionais: levam ao montador com o módulo já marcado. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-preselect]');
    if (!a) return;
    picked[a.getAttribute('data-preselect')] = true;
    renderBuilder();
  });
  renderBuilder();

  /* Barra fixa do montador no celular: aparece enquanto os passos estão na tela e o resumo não. */
  var bar = $('[data-builder-bar]');
  if ('IntersectionObserver' in window) {
    var small = window.matchMedia('(max-width: 879.98px)');
    var inBuilder = false, inSummary = false;
    var updateBar = function () { bar.hidden = !(small.matches && inBuilder && !inSummary); };
    new IntersectionObserver(function (en) { inBuilder = en[0].isIntersecting; updateBar(); }).observe($('[data-builder]'));
    new IntersectionObserver(function (en) { inSummary = en[0].isIntersecting; updateBar(); }, { threshold: 0.35 }).observe($('#resumo'));
    small.addEventListener('change', updateBar);
  }

  /* ── etapas ───────────────────────────────────────── */
  $('[data-steps]').innerHTML = (C.steps || []).map(function (st, i) {
    return '<li><span class="num" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<h3>' + esc(st.name) + '</h3><p>' + esc(st.text) + '</p></li>';
  }).join('');

  /* ── perguntas frequentes (uma aberta por vez) ───── */
  function faqAnswer(f) {
    /* Junta os serviços que têm o mesmo prazo: 'Landing page e site institucional: 15 a 30 dias.' */
    var groups = [];
    (f.deadlines || []).map(serviceById).filter(function (s) { return s && s.deadline; }).forEach(function (s) {
      var g = groups.filter(function (x) { return x.d === s.deadline; })[0];
      if (g) g.names.push(s.name.toLowerCase()); else groups.push({ d: s.deadline, names: [s.name] });
    });
    var lead = groups.map(function (g) { return listPt(g.names) + ': ' + g.d + '.'; }).join(' ');
    return (lead ? lead + ' ' : '') + f.a;
  }
  $('[data-faq]').innerHTML = (C.faq || []).map(function (f, i) {
    var open = i === 0;
    return '<div class="faq-item"><h3><button type="button" id="faq-q-' + i + '" aria-expanded="' + open + '" aria-controls="faq-a-' + i + '">' +
      '<span>' + esc(f.q) + '</span><span class="plus" aria-hidden="true">' + icon('plus', 18, 2.5) + '</span></button></h3>' +
      '<div id="faq-a-' + i + '" class="faq-panel" role="region" aria-labelledby="faq-q-' + i + '"' + (open ? '' : ' hidden') + '>' +
      '<p>' + esc(faqAnswer(f)) + '</p></div></div>';
  }).join('');
  $('[data-faq]').addEventListener('click', function (e) {
    var btn = e.target.closest('button[aria-controls]');
    if (!btn) return;
    var willOpen = btn.getAttribute('aria-expanded') !== 'true';
    $$('[data-faq] button[aria-controls]').forEach(function (b) {
      var on = b === btn && willOpen;
      b.setAttribute('aria-expanded', on ? 'true' : 'false');
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
  });

  /* ── formulário de orçamento ──────────────────────── */
  var form = $('[data-form]');
  var select = $('#f-servico');
  var addGroup = function (label, items) {
    if (!items.length) return;
    var g = document.createElement('optgroup');
    g.label = label;
    items.forEach(function (it) { g.appendChild(new Option(it[0], it[1])); });
    select.appendChild(g);
  };
  var opt = function (s) { return [s.shortName || s.name, s.name]; };
  addGroup('Sites e lojas', services.filter(function (s) { return !s.group; }).map(opt));
  var groups = [];
  services.forEach(function (s) { if (s.group && groups.indexOf(s.group) < 0) groups.push(s.group); });
  groups.forEach(function (g) { addGroup(g, services.filter(function (s) { return s.group === g; }).map(opt)); });
  addGroup('Sob medida', cp.name ? [opt(cp)] : []);
  addGroup('Complementos Premium', (C.premium || []).map(function (p) { return [p.name, premiumName(p)]; }));
  addGroup('Outro', [['Ainda não sei', 'Ainda não sei, quero ajuda para decidir']]);

  var fields = ['nome', 'email', 'servico', 'mensagem'];
  var status = $('[data-form-status]');
  function setError(k, msg) {
    var input = $('#f-' + k), err = $('#e-' + k);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    err.textContent = msg || '';
    err.hidden = !msg;
  }
  fields.forEach(function (k) {
    $('#f-' + k).addEventListener('input', function () { setError(k, ''); status.hidden = true; });
  });

  var val = function (k) { return $('#f-' + k).value.trim(); };
  function formMessage() {
    var lines = ['Olá, Udicode Studio! Meu nome é ' + val('nome') + '.', 'Tenho interesse em: ' + val('servico') + '.'];
    if (val('mensagem')) lines.push('', val('mensagem'));
    if (val('email')) lines.push('', 'Se preferir, envie a proposta para ' + val('email') + '.');
    lines.push('', 'Gostaria de receber um orçamento.');
    return lines.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errors = {};
    if (!val('nome')) errors.nome = 'Informe seu nome.';
    if (!val('servico')) errors.servico = 'Escolha o tipo de serviço. Se ainda não sabe, escolha "Ainda não sei".';
    if (val('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email'))) errors.email = 'Confira o e-mail, ele parece incompleto. Ou deixe em branco.';
    fields.forEach(function (k) { setError(k, errors[k]); });
    var first = fields.filter(function (k) { return errors[k]; })[0];
    if (first) { status.hidden = true; $('#f-' + first).focus(); return; }
    var link = waLink(formMessage());
    $('[data-form-link]').href = link;
    status.hidden = false;
    window.open(link, '_blank', 'noopener');
  });

  /* ── animação de entrada ──────────────────────────── */
  if ('IntersectionObserver' in window && !reduceMotion() && Element.prototype.animate) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        en.target.animate(
          [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }],
          { duration: 620, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
        );
      });
    }, { rootMargin: '0px 0px 6% 0px', threshold: 0 });
    $$('[data-reveal]').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      io.observe(el);
    });
  }
})();
