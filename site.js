/* AYSOUDA — behaviour. Plain JavaScript, no libraries, no build step.
   Content comes from js/content.js (window.AYSOUDA).                      */
(function () {
  'use strict';

  var data = window.AYSOUDA || { contact: {}, filters: [], photos: [], pieces: [] };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ── Photo helpers ──────────────────────────────────────── */

  var photoKey = function (p) { return p.id || p.file; };
  var photoById = {};
  data.photos.forEach(function (p) { photoById[photoKey(p)] = p; });

  function photoSrc(p, want) {
    if (!p.sizes) return '' + p.file;
    var w = p.sizes[p.sizes.length - 1];
    for (var i = 0; i < p.sizes.length; i++) { if (p.sizes[i] >= want) { w = p.sizes[i]; break; } }
    return '' + p.id + '-' + w + '.webp';
  }
  function photoSrcset(p) {
    if (!p.sizes) return '';
    return p.sizes.map(function (w) { return '' + p.id + '-' + w + '.webp ' + w + 'w'; }).join(', ');
  }
  function makeImg(p, sizes, lazy) {
    var img = new Image();
    if (p.w && p.h) { img.width = p.w; img.height = p.h; }
    if (lazy) img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = p.alt || p.title || '';
    var set = photoSrcset(p);
    if (set) { img.sizes = sizes; img.srcset = set; }
    img.src = photoSrc(p, 960);
    return img;
  }
  function tagLabels(p) {
    return (p.tags || []).map(function (t) {
      var f = data.filters.filter(function (x) { return x.id === t; })[0];
      return f ? f.label : null;
    }).filter(Boolean).join(', ');
  }

  /* ── Navigation ─────────────────────────────────────────── */

  var nav = $('nav');
  var menu = $('menu');

  function goTo(hash) {
    var target = hash === '#top' ? document.body : document.querySelector(hash);
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', hash === '#top' ? location.pathname + location.search : hash); } catch (e) { /* sandboxed preview */ }
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var hash = a.getAttribute('href');
    if (hash.length < 2) return;
    e.preventDefault();
    [menu, $('detail'), $('lightbox')].forEach(function (d) { if (d.open) d.close(); });
    goTo(hash);
  });

  $('menuOpen').addEventListener('click', function () { menu.showModal(); });
  $('menuClose').addEventListener('click', function () { menu.close(); });

  // highlight the section being read
  var navLinks = [].slice.call(document.querySelectorAll('.nav__links a, .dock a'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['collection', 'gallery', 'about', 'contact'].forEach(function (id) { var s = $(id); if (s) spy.observe(s); });
  }

  /* ── Scroll: nav, hero drift, turntable ─────────────────── */

  var heroImg = $('heroImg');
  var spinners = [].slice.call(document.querySelectorAll('[data-spin]'));
  var lastY = 0, ticking = false;

  function onFrame() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;

    nav.classList.toggle('is-solid', y > 40);
    if (y > vh * 0.6 && y > lastY + 4) nav.classList.add('is-hidden');
    else if (y < lastY - 4 || y < vh * 0.6) nav.classList.remove('is-hidden');
    lastY = y;

    if (reduceMotion) return;

    if (heroImg && y < vh * 1.2) heroImg.style.transform = 'translate3d(0,' + (y * 0.08).toFixed(1) + 'px,0)';

    // each top-down cake turns a little as it crosses the screen
    spinners.forEach(function (img) {
      var r = img.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var progress = (r.top + r.height / 2) / vh - 0.5;          // -0.5 … 0.5
      var deg = progress * 70 * Number(img.dataset.spin);
      if (swipeRow()) deg = progress * 24 + ((r.left + r.width / 2) / window.innerWidth - 0.5) * 120;
      img.style.transform = 'rotate(' + deg.toFixed(2) + 'deg)';
    });
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }, { passive: true });
  window.addEventListener('resize', onFrame);

  /* ── Phone: swipe row of cakes, and the dock ────────────── */

  var discs = $('discs'), dock = $('dock'), contactEl = $('contact');
  function swipeRow() { return discs && discs.scrollWidth > discs.clientWidth + 4; }
  function discIndex() {
    var items = discs.children, mid = discs.scrollLeft + discs.clientWidth / 2, best = 0, gap = Infinity;
    for (var i = 0; i < items.length; i++) {
      var d = Math.abs(items[i].offsetLeft + items[i].offsetWidth / 2 - mid);
      if (d < gap) { gap = d; best = i; }
    }
    return best;
  }
  function discGo(i) {
    var items = discs.children;
    i = Math.max(0, Math.min(items.length - 1, i));
    discs.scrollTo({ left: items[i].offsetLeft + items[i].offsetWidth / 2 - discs.clientWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  function discState() {
    var i = discIndex(), n = discs.children.length;
    $('discCount').textContent = (i + 1) + ' / ' + n;
    $('discPrev').disabled = i === 0;
    $('discNext').disabled = i === n - 1;
  }
  if (discs) {
    discs.addEventListener('scroll', function () {
      discState();
      if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
    }, { passive: true });
    $('discPrev').addEventListener('click', function () { discGo(discIndex() - 1); });
    $('discNext').addEventListener('click', function () { discGo(discIndex() + 1); });
    discs.addEventListener('keydown', function (e) {
      if (!swipeRow()) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); discGo(discIndex() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); discGo(discIndex() - 1); }
    });
    discState();
  }
  function dockState() {
    if (!dock) return;
    var past = window.scrollY > window.innerHeight * 0.55;
    var atContact = contactEl && contactEl.getBoundingClientRect().top < window.innerHeight * 0.8;
    dock.classList.toggle('is-on', past && !atContact);
  }
  window.addEventListener('scroll', dockState, { passive: true });
  dockState();
  onFrame();

  /* ── Images unveil as they arrive ───────────────────────── */

  var unveils = [].slice.call(document.querySelectorAll('.unveil'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px 12% 0px', threshold: 0 });
    unveils.forEach(function (u) { io.observe(u); });
  } else {
    unveils.forEach(function (u) { u.classList.add('is-in'); });
  }

  /* ── Gallery ────────────────────────────────────────────── */

  var grid = $('grid');
  var filtersEl = $('filters');
  var activeFilter = 'all';
  var visible = data.photos.slice();
  var tiles = data.photos.map(function (p) {
    var b = el('button', 'tile');
    b.type = 'button';
    b.setAttribute('aria-label', 'Open ' + p.title);
    b.appendChild(makeImg(p, '(min-width: 1200px) 23vw, (min-width: 700px) 31vw, 46vw', true));
    b.appendChild(el('span', 'tile__cap', p.title));
    b.addEventListener('click', function () { openLightbox(visible, visible.indexOf(p), b.querySelector('img')); });
    var img = b.querySelector('img');
    if (!p.w) img.addEventListener('load', function () { p.w = img.naturalWidth; p.h = img.naturalHeight; layout(); });
    return { photo: p, node: b };
  });

  function columnCount() {
    var w = window.innerWidth;
    return w >= 1200 ? 4 : w >= 700 ? 3 : 2;
  }
  var lastCols = 0;
  function layout() {
    var n = columnCount();
    lastCols = n;
    var cols = [], heights = [];
    for (var i = 0; i < n; i++) { cols.push(el('div', 'grid__col')); heights.push(i === 1 ? 0.35 : i === 3 ? 0.2 : 0); }
    tiles.forEach(function (t) {
      if (visible.indexOf(t.photo) === -1) return;
      var k = 0;
      for (var j = 1; j < n; j++) if (heights[j] < heights[k] - 0.02) k = j;
      cols[k].appendChild(t.node);
      heights[k] += (t.photo.h && t.photo.w ? t.photo.h / t.photo.w : 1.25) + 0.05;
    });
    grid.replaceChildren.apply(grid, cols);
  }
  window.addEventListener('resize', function () { if (columnCount() !== lastCols) layout(); });

  function setFilter(id) {
    activeFilter = id;
    visible = data.photos.filter(function (p) { return id === 'all' || (p.tags || []).indexOf(id) !== -1; });
    [].forEach.call(filtersEl.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === id)); });
    if (document.startViewTransition && !reduceMotion) {
      tiles.forEach(function (t, i) { t.node.style.viewTransitionName = 'tile-' + i; });
      var vt = document.startViewTransition(layout);
      vt.finished.finally(function () { tiles.forEach(function (t) { t.node.style.viewTransitionName = ''; }); });
    } else {
      layout();
    }
  }

  [{ id: 'all', label: 'All' }].concat(data.filters).forEach(function (f) {
    var count = f.id === 'all' ? data.photos.length : data.photos.filter(function (p) { return (p.tags || []).indexOf(f.id) !== -1; }).length;
    if (!count) return;                                    // never show an empty category
    var b = el('button', null, f.label);
    b.type = 'button';
    b.dataset.filter = f.id;
    b.setAttribute('aria-pressed', String(f.id === 'all'));
    var sup = el('sup', null, String(count));
    sup.setAttribute('aria-label', count + ' photographs');
    b.appendChild(sup);
    b.addEventListener('click', function () { setFilter(f.id); });
    filtersEl.appendChild(b);
  });
  layout();

  /* ── Photo viewer ───────────────────────────────────────── */

  var lightbox = $('lightbox');
  var lbImg = $('lbImg');
  var lbSet = [], lbIndex = 0, lbToken = 0;

  function showPhoto(i, dir, seed) {
    lbIndex = (i + lbSet.length) % lbSet.length;
    var p = lbSet[lbIndex];
    var token = ++lbToken;
    var big = photoSrc(p, Math.min(1600, Math.round(window.innerWidth * (window.devicePixelRatio || 1))));
    $('lbCount').textContent = (lbIndex + 1) + ' / ' + lbSet.length;
    $('lbTitle').textContent = p.title;
    $('lbTags').textContent = tagLabels(p);

    var apply = function () {
      if (token !== lbToken) return;
      lbImg.alt = p.alt || p.title;
      if (p.w && p.h) { lbImg.width = p.w; lbImg.height = p.h; } else { lbImg.removeAttribute('width'); lbImg.removeAttribute('height'); }
      if (seed) {                       // keep the thumbnail up until the large file is ready
        lbImg.src = seed;
        var hi = new Image();
        hi.onload = function () { if (token === lbToken) lbImg.src = big; };
        hi.src = big;
      } else {
        lbImg.src = big;
      }
      lbImg.classList.remove('is-swapping');
    };
    if (dir && !reduceMotion) {
      lbImg.style.setProperty('--dir', (dir > 0 ? -28 : 28) + 'px');
      lbImg.classList.add('is-swapping');
      var pre = new Image();
      var done = false;
      var go = function () { if (done) return; done = true; lbImg.style.setProperty('--dir', (dir > 0 ? 28 : -28) + 'px'); apply(); };
      pre.onload = pre.onerror = function () { setTimeout(go, 160); };
      pre.src = big;
      setTimeout(go, 1200);
    } else {
      apply();
    }
    // warm the neighbours
    [1, -1].forEach(function (d) {
      var n = lbSet[(lbIndex + d + lbSet.length) % lbSet.length];
      if (n && n !== p) new Image().src = photoSrc(n, Math.min(1600, Math.round(window.innerWidth * (window.devicePixelRatio || 1))));
    });
  }

  function openLightbox(set, index, fromImg) {
    lbSet = set; lbToken++;
    var seed = fromImg ? (fromImg.currentSrc || fromImg.src) : null;
    var open = function () { lightbox.showModal(); showPhoto(index, 0, seed); };
    if (fromImg && document.startViewTransition && !reduceMotion) {
      fromImg.style.viewTransitionName = 'shared-photo';
      var vt = document.startViewTransition(function () {
        fromImg.style.viewTransitionName = '';
        lbImg.style.viewTransitionName = 'shared-photo';
        open();
      });
      vt.finished.finally(function () { lbImg.style.viewTransitionName = ''; });
    } else {
      open();
    }
  }

  $('lbPrev').addEventListener('click', function () { showPhoto(lbIndex - 1, -1); });
  $('lbNext').addEventListener('click', function () { showPhoto(lbIndex + 1, 1); });
  $('lbClose').addEventListener('click', function () { lightbox.close(); });
  lightbox.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') showPhoto(lbIndex + 1, 1);
    if (e.key === 'ArrowLeft') showPhoto(lbIndex - 1, -1);
  });
  // tap the empty margin to close; swipe to move
  var stage = $('lbStage'), startX = null, startY = 0;
  stage.addEventListener('click', function (e) { if (e.target === stage) lightbox.close(); });
  stage.addEventListener('pointerdown', function (e) { startX = e.clientX; startY = e.clientY; });
  stage.addEventListener('pointermove', function (e) {
    if (startX == null || e.pointerType === 'mouse' || reduceMotion) return;
    var dx = e.clientX - startX;
    if (Math.abs(dx) < 8) return;
    lbImg.classList.add('is-dragging');
    lbImg.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 40).toFixed(2) + 'deg)';
    lbImg.style.opacity = String(Math.max(0.35, 1 - Math.abs(dx) / 500));
  });
  function dropDrag() { lbImg.classList.remove('is-dragging'); lbImg.style.transform = ''; lbImg.style.opacity = ''; }
  stage.addEventListener('pointerup', function (e) {
    if (startX == null) return;
    var dx = e.clientX - startX, dy = e.clientY - startY;
    startX = null; dropDrag();
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) showPhoto(lbIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', function () { startX = null; dropDrag(); });
  lbImg.draggable = false;

  // the turntable cakes open in the viewer too
  [].forEach.call(document.querySelectorAll('[data-photo]'), function (b) {
    b.addEventListener('click', function () {
      var p = photoById[b.dataset.photo];
      if (p) openLightbox(data.photos, data.photos.indexOf(p), null);
    });
  });

  /* ── Cake detail view ───────────────────────────────────── */

  var detail = $('detail');
  var detailBody = $('detailBody');

  function openPiece(id) {
    var idx = -1;
    data.pieces.forEach(function (x, i) { if (x.id === id) idx = i; });
    if (idx === -1) return;
    var piece = data.pieces[idx];
    var photos = piece.photos.map(function (k) { return photoById[k]; }).filter(Boolean);
    var next = data.pieces[(idx + 1) % data.pieces.length];

    var text = el('div', 'detail__text');
    var h = el('h2', 'detail__title', piece.title); h.id = 'detailTitle';
    text.appendChild(h);
    text.appendChild(el('p', 'detail__desc', piece.text));
    if (piece.notes && piece.notes.length) {
      var ul = el('ul', 'detail__notes');
      ul.setAttribute('aria-label', 'Design details');
      piece.notes.forEach(function (n) { ul.appendChild(el('li', null, n)); });
      text.appendChild(ul);
    }
    var actions = el('div', 'detail__actions');
    var ask = el('a', 'btn', 'Ask about a cake like this'); ask.href = '#contact';
    actions.appendChild(ask);
    text.appendChild(actions);

    var pics = el('div', 'detail__photos');
    photos.forEach(function (p, i) {
      var b = el('button'); b.type = 'button';
      b.setAttribute('aria-label', 'View ' + p.title + ' full screen');
      b.appendChild(makeImg(p, '(min-width: 900px) 50vw, 100vw', i > 0));
      b.addEventListener('click', function () { openLightbox(photos, i, b.querySelector('img')); });
      pics.appendChild(b);
    });

    var foot = el('div', 'detail__next');
    foot.appendChild(el('span', null, 'Next in the collection'));
    var nb = el('button', null, next.title); nb.type = 'button';
    nb.addEventListener('click', function () { openPiece(next.id); });
    foot.appendChild(nb);

    detailBody.replaceChildren(text, pics, foot);
    if (!detail.open) detail.showModal();
    detail.scrollTop = 0;
  }

  $('detailClose').addEventListener('click', function () { detail.close(); });
  [].forEach.call(document.querySelectorAll('[data-piece]'), function (b) {
    b.addEventListener('click', function () { openPiece(b.dataset.piece); });
  });

  /* ── Contact ────────────────────────────────────────────── */

  var c = data.contact || {};
  var wa = String(c.whatsapp || '').replace(/\D/g, '');
  var ig = String(c.instagram || '').replace(/^@/, '').trim();
  var mail = String(c.email || '').trim();
  var endpoint = String((data.form && data.form.endpoint) || '').trim();

  (function () {
    var box = $('contactActions');
    var items = [];
    if (wa) items.push({ label: 'WhatsApp', href: 'https://wa.me/' + wa, plain: '+' + wa });
    if (ig) items.push({ label: 'Instagram', href: 'https://www.instagram.com/' + encodeURIComponent(ig) + '/', plain: '@' + ig });
    if (mail) items.push({ label: 'Email', href: 'mailto:' + mail, plain: mail });
    items.forEach(function (it) {
      var a = el('a', 'textlink', it.label);
      a.href = it.href;
      if (it.href.indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; }
      box.appendChild(a);
    });
    if (items.length) {
      var plain = el('p', 'contact__plain');
      plain.style.flexBasis = '100%';
      items.forEach(function (it, i) {
        if (i) plain.appendChild(document.createTextNode('   '));
        plain.appendChild(el('b', null, it.plain));
      });
      box.appendChild(plain);
    }
  })();

  /* ── Enquiry form ─────────────────────────────────────────
     Where an enquiry goes, in order of preference:
       1. form.endpoint in content.js  → sent straight to her inbox
       2. contact.whatsapp             → opens WhatsApp with the message written
       3. contact.email                → opens the visitor's email app, message written
     With none of these set, the form says plainly that it is not connected. */

  (function () {
    var form = $('enquiry');
    if (!form) return;
    var send = $('fSend'), status = $('fStatus');
    var mode = endpoint ? 'endpoint' : wa ? 'whatsapp' : mail ? 'email' : 'none';
    var labels = { endpoint: 'Send enquiry', whatsapp: 'Continue in WhatsApp', email: 'Continue in email', none: 'Send enquiry' };
    send.textContent = labels[mode];

    function say(text, kind) { status.textContent = text; status.className = 'form__status' + (kind ? ' is-' + kind : ''); }

    function check(field) {
      var wrap = field.closest('.field');
      var old = wrap.querySelector('.field__error');
      if (old) old.remove();
      var bad = field.required && !field.value.trim();
      wrap.classList.toggle('is-invalid', bad);
      if (bad) {
        var msg = el('p', 'field__error', 'Please fill in ' + wrap.querySelector('label').textContent.toLowerCase() + '.');
        msg.id = field.id + 'Error';
        field.setAttribute('aria-describedby', msg.id);
        wrap.appendChild(msg);
      } else {
        field.removeAttribute('aria-describedby');
      }
      return !bad;
    }
    [].forEach.call(form.elements, function (f) {
      if (f.name) f.addEventListener('input', function () { if (f.closest('.field').classList.contains('is-invalid')) check(f); });
    });

    function compose() {
      var v = function (id) { return $(id).value.trim(); };
      var lines = ['Hello Aysouda, I would like to ask about a cake.', '', 'Name: ' + v('fName'), 'Contact: ' + v('fReach')];
      if (v('fOccasion')) lines.push('Occasion: ' + v('fOccasion'));
      if (v('fDate')) lines.push('Date needed: ' + v('fDate'));
      lines.push('', v('fMessage'));
      return lines.join('\n');
    }
    function openLink(href) {              // a real link click, so it also works inside previews
      var a = document.createElement('a');
      a.href = href; a.target = '_blank'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      [].forEach.call(form.elements, function (f) { if (f.name && !check(f) && !firstBad) firstBad = f; });
      if (firstBad) { firstBad.focus(); say('', ''); return; }

      if (mode === 'none') {
        say('This form is not connected to Aysouda yet, so nothing was sent. Add her contact details in js/content.js.', 'bad');
        return;
      }
      if (mode === 'whatsapp') {
        openLink('https://wa.me/' + wa + '?text=' + encodeURIComponent(compose()));
        say('Your message is written out in WhatsApp. Press send there to finish.', '');
        return;
      }
      if (mode === 'email') {
        openLink('mailto:' + mail + '?subject=' + encodeURIComponent('Cake enquiry from ' + $('fName').value.trim()) + '&body=' + encodeURIComponent(compose()));
        say('Your message is written out in your email app. Press send there to finish. If nothing opened, write to ' + mail + '.', '');
        return;
      }
      send.disabled = true; send.textContent = 'Sending';
      fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); })
        .then(function () { form.reset(); say('Enquiry sent. Aysouda will be in touch.', 'good'); })
        .catch(function () { say('The enquiry could not be sent. Please try again, or use the contact links.', 'bad'); })
        .finally(function () { send.disabled = false; send.textContent = labels[mode]; });
    });
  })();

  // arriving on a link such as …/#gallery
  if (location.hash && location.hash.length > 1) {
    try { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); } catch (e) { /* not a selector */ }
  }
})();
