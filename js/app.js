(function () {
  window.ColumbinaApp = window.ColumbinaApp || {};

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function replayEnter(node) {
    if (!node) return;
    node.classList.remove('panel-enter');
    void node.offsetWidth;
    node.classList.add('panel-enter');
  }

  function getMoonSvg(phase) {
    if (phase === 'crescent') {
      return (
        '<svg class="moon-glyph" viewBox="0 0 48 48" fill="none">' +
        '<circle cx="24" cy="24" r="19" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3" />' +
        '<path d="M28 11A14 14 0 1 0 32.5 34.8A11 11 0 1 1 28 11Z" fill="currentColor" fill-opacity="0.92" />' +
        '<circle cx="32" cy="17" r="1.6" fill="currentColor" />' +
        '</svg>'
      );
    }
    if (phase === 'new') {
      return (
        '<svg class="moon-glyph" viewBox="0 0 48 48" fill="none">' +
        '<circle cx="24" cy="24" r="19" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3" />' +
        '<circle cx="24" cy="24" r="12.5" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.12" />' +
        '<path d="M24 9.5A14.5 14.5 0 0 1 38.5 24" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />' +
        '<circle cx="24" cy="24" r="2.2" fill="currentColor" fill-opacity="0.8" />' +
        '</svg>'
      );
    }
    return (
      '<svg class="moon-glyph" viewBox="0 0 48 48" fill="none">' +
      '<circle cx="24" cy="24" r="19" stroke="currentColor" stroke-opacity="0.28" />' +
      '<circle cx="24" cy="24" r="12.5" fill="currentColor" fill-opacity="0.9" />' +
      '<path d="M24 3v5M24 40v5M3 24h5M40 24h5" stroke="currentColor" stroke-opacity="0.45" stroke-linecap="round" />' +
      '</svg>'
    );
  }

  function getTalentIcon(icon) {
    if (icon === 'droplet') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2.8S5.5 10.2 5.5 14.7a6.5 6.5 0 0 0 13 0C18.5 10.2 12 2.8 12 2.8Z" /><path d="M9.5 15.2a2.8 2.8 0 0 0 3 2.5" stroke-linecap="round" /></svg>';
    }
    if (icon === 'ripple') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="2.8" /><circle cx="12" cy="12" r="6.4" stroke-opacity="0.72" /><circle cx="12" cy="12" r="9.6" stroke-opacity="0.38" stroke-dasharray="2.5 2.5" /></svg>';
    }
    if (icon === 'moon') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19.5 13.8A7.8 7.8 0 0 1 10.2 4.5 7.8 7.8 0 1 0 19.5 13.8Z" /><circle cx="17" cy="6.8" r="1" fill="currentColor" /></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3.2 14.3 9.7 20.8 12 14.3 14.3 12 20.8 9.7 14.3 3.2 12 9.7 9.7 12 3.2Z" /></svg>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var DATA = window.ColumbinaApp.DATA;
    if (!DATA) return;

    var canvasCtrl = window.ColumbinaApp.createLunarCanvas('moon-canvas');
    var audioCtrl = window.ColumbinaApp.createLunarAudio();

    // Hydrate Hero intro & Dossier Stats
    el('hero-intro').textContent = DATA.meta.intro;

    el('dossier-stats').innerHTML = DATA.meta.stats
      .map(function (item) {
        return (
          '<div class="stat-item">' +
          '<div class="stat-label">' + escapeHtml(item.label) + '</div>' +
          '<div class="stat-value">' + escapeHtml(item.value) + '</div>' +
          '<div class="stat-sub">' + escapeHtml(item.sub) + '</div>' +
          '</div>'
        );
      })
      .join('');

    el('design-tags').innerHTML = DATA.meta.designTags
      .map(function (tag) {
        return '<span class="design-tag">' + escapeHtml(tag) + '</span>';
      })
      .join('');

    // Theme Switcher
    var themeBtn = el('theme-toggle');
    var themeLabel = el('theme-label');
    themeBtn.addEventListener('click', function () {
      var html = document.documentElement;
      var next = html.getAttribute('data-theme') === 'fatui' ? 'lunar' : 'fatui';
      html.setAttribute('data-theme', next);
      themeLabel.textContent = next === 'fatui' ? '冬夜旧影' : '空月圣域';
      canvasCtrl.triggerRipple(window.innerWidth * 0.5, 40, { count: 3, maxRadius: 420, speed: 3.1 });
      audioCtrl.playChime(next === 'fatui' ? 1 : 4);
    });

    // Audio Toggle
    var audioBtn = el('audio-toggle');
    var audioLabel = audioBtn.querySelector('.btn-label');
    audioBtn.addEventListener('click', function () {
      var playing = audioCtrl.toggle();
      audioBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      if (audioLabel) audioLabel.textContent = playing ? '月歌' : '静谧';
      if (playing) {
        var rect = audioBtn.getBoundingClientRect();
        canvasCtrl.triggerRipple(rect.left + rect.width / 2, rect.top + rect.height / 2, {
          count: 3,
          maxRadius: 220
        });
      }
    });

    // Mobile Menu
    var mobileBtn = el('mobile-menu-btn');
    var mobileNav = el('mobile-nav');
    mobileBtn.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('is-open');
      mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('is-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
      });
    });

    // Hero Ripple & Sanctuary Ripple Buttons
    function bindRippleBtn(buttonId) {
      var btn = el(buttonId);
      if (!btn) return;
      btn.addEventListener('click', function () {
        var rect = btn.getBoundingClientRect();
        canvasCtrl.triggerRipple(rect.left + rect.width / 2, rect.top + rect.height / 2, {
          count: 4,
          maxRadius: 340,
          speed: 2.8
        });
        audioCtrl.playChime(3);
      });
    }
    bindRippleBtn('hero-ripple-btn');
    bindRippleBtn('sanctuary-ripple-btn');

    // Subtle Hero Parallax (mouse move on desktop)
    var heroSection = el('hero');
    var heroParallax = el('hero-parallax');
    if (heroSection && heroParallax && window.matchMedia('(pointer: fine)').matches) {
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        var dx = (e.clientX - rect.left) / rect.width - 0.5;
        var dy = (e.clientY - rect.top) / rect.height - 0.5;
        heroParallax.style.transform =
          'translate3d(' + (dx * 16).toFixed(1) + 'px,' + (dy * 10).toFixed(1) + 'px,0)';
      });
      heroSection.addEventListener('pointerleave', function () {
        heroParallax.style.transform = 'translate3d(0,0,0)';
      });
    }

    // 4-Language CV Tabs
    var cvTabsEl = el('cv-tabs');
    var cvPanelEl = el('cv-panel');
    var activeCv = 0;

    function renderCv() {
      cvTabsEl.innerHTML = DATA.cvList
        .map(function (cv, idx) {
          return (
            '<button type="button" role="tab" class="tab-btn' +
            (idx === activeCv ? ' is-active' : '') +
            '" aria-selected="' +
            (idx === activeCv ? 'true' : 'false') +
            '" data-cv="' +
            idx +
            '">' +
            escapeHtml(cv.label) +
            '</button>'
          );
        })
        .join('');

      var current = DATA.cvList[activeCv];
      cvPanelEl.innerHTML =
        '<div class="cv-actor-row">' +
        '<span class="cv-actor">' + escapeHtml(current.actor) + '</span>' +
        '<span class="cv-title">' + escapeHtml(current.title) + '</span>' +
        '</div>' +
        '<blockquote class="cv-sample">' + escapeHtml(current.sample) + '</blockquote>' +
        '<p class="cv-notes">' + escapeHtml(current.notes) + '</p>';
      replayEnter(cvPanelEl);
    }

    cvTabsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cv]');
      if (!btn) return;
      activeCv = Number(btn.getAttribute('data-cv'));
      renderCv();
      audioCtrl.playChime(activeCv);
    });
    renderCv();

    // Peer Evaluation Carousel
    var peerContentEl = el('peer-content');
    var peerDotsEl = el('peer-dots');
    var activePeer = 0;

    function renderPeer() {
      var item = DATA.peerQuotes[activePeer];
      peerContentEl.innerHTML =
        '<span class="peer-badge">✦ ' + escapeHtml(item.badge) + '</span>' +
        '<p class="peer-quote">“' + escapeHtml(item.quote) + '”</p>' +
        '<div class="peer-footer">' +
        '<div><span class="peer-speaker">' + escapeHtml(item.speaker) + '</span>' +
        '<span class="peer-role">' + escapeHtml(item.role) + '</span></div>' +
        '<span class="peer-tag">' + escapeHtml(item.tag) + '</span>' +
        '</div>';

      peerDotsEl.innerHTML = DATA.peerQuotes
        .map(function (_, idx) {
          return (
            '<button type="button" class="peer-dot' +
            (idx === activePeer ? ' is-active' : '') +
            '" data-peer="' +
            idx +
            '" aria-label="查看第 ' +
            (idx + 1) +
            ' 条评价"></button>'
          );
        })
        .join('');
      replayEnter(peerContentEl);
    }

    el('peer-prev').addEventListener('click', function () {
      activePeer = (activePeer - 1 + DATA.peerQuotes.length) % DATA.peerQuotes.length;
      renderPeer();
      audioCtrl.playChime(activePeer + 1);
    });
    el('peer-next').addEventListener('click', function () {
      activePeer = (activePeer + 1) % DATA.peerQuotes.length;
      renderPeer();
      audioCtrl.playChime(activePeer + 1);
    });
    peerDotsEl.addEventListener('click', function (e) {
      var dot = e.target.closest('[data-peer]');
      if (!dot) return;
      activePeer = Number(dot.getAttribute('data-peer'));
      renderPeer();
      audioCtrl.playChime(activePeer);
    });
    renderPeer();

    // Three-Phase Moon Lore Chronicle
    var loreTabsEl = el('lore-tabs');
    var lorePanelEl = el('lore-panel');
    var activeLore = 0;

    function renderLore() {
      loreTabsEl.innerHTML = DATA.lorePhases
        .map(function (item, idx) {
          return (
            '<button type="button" role="tab" class="moon-tab' +
            (idx === activeLore ? ' is-active' : '') +
            '" aria-selected="' +
            (idx === activeLore ? 'true' : 'false') +
            '" data-lore="' +
            idx +
            '">' +
            getMoonSvg(item.moonSvgPhase) +
            '<span><span class="moon-tab-title">' +
            escapeHtml(item.phase) +
            '</span><span class="moon-tab-sub">' +
            escapeHtml(item.subtitle) +
            '</span></span></button>'
          );
        })
        .join('');

      var current = DATA.lorePhases[activeLore];
      var paragraphsHtml = current.paragraphs
        .map(function (p) {
          return '<p>' + escapeHtml(p) + '</p>';
        })
        .join('');
      var detailsHtml = current.details
        .map(function (d) {
          return (
            '<div class="lore-meta-row">' +
            '<span class="lore-meta-label">' + escapeHtml(d.label) + '</span>' +
            '<span class="lore-meta-value">' + escapeHtml(d.value) + '</span>' +
            '</div>'
          );
        })
        .join('');

      lorePanelEl.innerHTML =
        '<div class="lore-grid">' +
        '<div class="lore-text">' +
        '<span class="lore-era">' + escapeHtml(current.era) + '</span>' +
        '<h3 class="lore-heading">' + escapeHtml(current.heading) + '</h3>' +
        paragraphsHtml +
        '<blockquote class="lore-motto">' + escapeHtml(current.motto) + '</blockquote>' +
        '</div>' +
        '<div class="lore-meta-box">' + detailsHtml + '</div>' +
        '</div>';
      replayEnter(lorePanelEl);
    }

    loreTabsEl.addEventListener('click', function (e) {
      var tab = e.target.closest('[data-lore]');
      if (!tab) return;
      activeLore = Number(tab.getAttribute('data-lore'));
      renderLore();
      audioCtrl.playChime(activeLore + 2);
    });
    renderLore();

    // Combat Talents
    var talentTabsEl = el('talent-tabs');
    var talentDetailEl = el('talent-detail');
    var activeTalent = 1; // Default highlight E skill (core mechanic)

    function renderTalents() {
      talentTabsEl.innerHTML = DATA.talents
        .map(function (t, idx) {
          return (
            '<button type="button" role="tab" class="talent-tab' +
            (idx === activeTalent ? ' is-active' : '') +
            '" aria-selected="' +
            (idx === activeTalent ? 'true' : 'false') +
            '" data-talent="' +
            idx +
            '">' +
            '<span class="talent-tab-key">' + escapeHtml(t.key) + '</span>' +
            '<span class="talent-tab-name">' + escapeHtml(t.type) + '</span>' +
            '</button>'
          );
        })
        .join('');

      var t = DATA.talents[activeTalent];
      var mechHtml = t.mechanics
        .map(function (m) {
          return (
            '<div class="mech-item">' +
            '<div class="mech-label">' + escapeHtml(m.label) + '</div>' +
            '<p class="mech-text">' + escapeHtml(m.text) + '</p>' +
            '</div>'
          );
        })
        .join('');
      var tagsHtml = t.tags
        .map(function (tag) {
          return '<span class="chip">' + escapeHtml(tag) + '</span>';
        })
        .join('');

      talentDetailEl.innerHTML =
        '<div class="talent-head">' +
        '<div class="talent-icon-badge">' + getTalentIcon(t.icon) + '</div>' +
        '<div>' +
        '<div class="talent-type">' + escapeHtml(t.type) + '</div>' +
        '<h4 class="talent-name">' + escapeHtml(t.name) + '</h4>' +
        '<div class="talent-en">' + escapeHtml(t.enName) + '</div>' +
        '</div>' +
        '</div>' +
        '<p class="talent-summary">' + escapeHtml(t.summary) + '</p>' +
        '<div class="mech-list">' + mechHtml + '</div>' +
        '<div class="tag-row">' + tagsHtml + '</div>';
      replayEnter(talentDetailEl);
    }

    talentTabsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-talent]');
      if (!btn) return;
      activeTalent = Number(btn.getAttribute('data-talent'));
      renderTalents();
      audioCtrl.playChime(activeTalent);
    });
    renderTalents();

    // Lunar Reaction Simulator
    var reactionPillsEl = el('reaction-pills');
    var reactionDetailEl = el('reaction-detail');
    var reactionAura = el('reaction-aura');
    var orbitPartner = el('orbit-partner');
    var activeReaction = 0;
    var partnerLabels = ['雷', '草', '岩'];

    function renderReaction() {
      var r = DATA.lunarReactions[activeReaction];
      reactionAura.style.background = r.glow;
      orbitPartner.textContent = partnerLabels[activeReaction] || '月';
      orbitPartner.style.borderColor = r.color;
      orbitPartner.style.boxShadow = '0 0 24px ' + r.glow;
      orbitPartner.style.color = r.color;

      reactionPillsEl.innerHTML = DATA.lunarReactions
        .map(function (item, idx) {
          var isActive = idx === activeReaction;
          return (
            '<button type="button" role="tab" class="reaction-pill' +
            (isActive ? ' is-active' : '') +
            '" style="' +
            (isActive ? 'background:' + item.color + ';box-shadow:0 0 22px ' + item.glow + ';' : '') +
            '" aria-selected="' +
            (isActive ? 'true' : 'false') +
            '" data-reaction="' +
            idx +
            '">' +
            escapeHtml(item.name) +
            '</button>'
          );
        })
        .join('');

      var metricsHtml = r.metrics
        .map(function (m) {
          return (
            '<div class="metric-chip"><span>' +
            escapeHtml(m.label) +
            '</span><strong>' +
            escapeHtml(m.value) +
            '</strong></div>'
          );
        })
        .join('');

      reactionDetailEl.innerHTML =
        '<div class="reaction-title">' +
        '<h4 style="color:' + r.color + '">' + escapeHtml(r.name) + '</h4>' +
        '<span>' + escapeHtml(r.elements) + ' · ' + escapeHtml(r.enName) + '</span>' +
        '</div>' +
        '<div class="reaction-block">' +
        '<span class="reaction-block-label">引力干涉强化</span>' +
        '<p>' + escapeHtml(r.interference) + '</p>' +
        '</div>' +
        '<div class="reaction-block">' +
        '<span class="reaction-block-label">月之领域 · 新月法则</span>' +
        '<p>' + escapeHtml(r.domainBuff) + '</p>' +
        '</div>' +
        '<div class="reaction-block">' +
        '<span class="reaction-block-label">配队契合</span>' +
        '<p>' + escapeHtml(r.synergy) + '</p>' +
        '</div>' +
        '<div class="reaction-metrics">' + metricsHtml + '</div>';
      replayEnter(reactionDetailEl);
    }

    reactionPillsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-reaction]');
      if (!btn) return;
      activeReaction = Number(btn.getAttribute('data-reaction'));
      renderReaction();
      var rect = orbitPartner.getBoundingClientRect();
      canvasCtrl.triggerRipple(rect.left + rect.width / 2, rect.top + rect.height / 2, {
        count: 2,
        maxRadius: 170
      });
      audioCtrl.playChime(activeReaction + 2);
    });
    renderReaction();

    // Interactive SVG Constellation Star Map (御月鸽座)
    var linksGroup = el('constellation-links');
    var dustGroup = el('constellation-dust');
    var nodesGroup = el('constellation-nodes');
    var cPillsEl = el('constellation-pills');
    var cDetailEl = el('constellation-detail');
    var activeStar = 0;

    // Seed background dust stars inside SVG
    var dustCoords = [
      [56, 78, 1.3], [92, 232, 1], [166, 52, 1.4], [274, 62, 1.1],
      [368, 92, 1.5], [404, 154, 1.2], [388, 292, 1.3], [298, 314, 1],
      [182, 318, 1.4], [74, 304, 1.2], [44, 178, 1], [248, 166, 1.1]
    ];
    dustGroup.innerHTML = dustCoords
      .map(function (pt) {
        return '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + pt[2] + '" fill="currentColor" />';
      })
      .join('');

    // Draw constellation connecting lines
    var starPairs = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 4], [2, 4]
    ];
    linksGroup.innerHTML = starPairs
      .map(function (pair) {
        var a = DATA.constellations[pair[0]];
        var b = DATA.constellations[pair[1]];
        return (
          '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y +
          '" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.2" />'
        );
      })
      .join('');

    function renderConstellation() {
      nodesGroup.innerHTML = DATA.constellations
        .map(function (c, idx) {
          var isActive = idx === activeStar;
          var color = c.key ? '#e9cfa0' : 'currentColor';
          return (
            '<g class="star-node' + (isActive ? ' is-active' : '') +
            '" tabindex="0" role="button" aria-label="命之座第' + c.level + '层：' + escapeHtml(c.name) +
            '" data-star="' + idx + '">' +
            '<circle class="star-halo" cx="' + c.x + '" cy="' + c.y + '" r="22" fill="url(#starGlow)" style="color:' + color + '" />' +
            '<circle class="star-ring" cx="' + c.x + '" cy="' + c.y + '" r="16" stroke="' + color + '" stroke-width="1.1" fill="none" stroke-dasharray="3 3" />' +
            '<circle class="star-core" cx="' + c.x + '" cy="' + c.y + '" r="' + (isActive ? 7.5 : c.key ? 6 : 4.8) +
            '" fill="' + (isActive ? '#ffffff' : color) + '" />' +
            '<text class="star-label" x="' + c.x + '" y="' + (c.y - 16) + '" text-anchor="middle">C' + c.level + '</text>' +
            '</g>'
          );
        })
        .join('');

      cPillsEl.innerHTML = DATA.constellations
        .map(function (c, idx) {
          return (
            '<button type="button" class="c-pill' +
            (c.key ? ' c-pill--key' : '') +
            (idx === activeStar ? ' is-active' : '') +
            '" data-star="' + idx + '" aria-label="第 ' + c.level + ' 层命之座">' +
            'C' + c.level +
            '</button>'
          );
        })
        .join('');

      var current = DATA.constellations[activeStar];
      cDetailEl.innerHTML =
        '<div class="c-meta-row">' +
        '<span class="c-level">CONSTELLATION ' + current.level + '</span>' +
        '<span class="c-tag' + (current.key ? ' c-tag--key' : '') + '">' + escapeHtml(current.tag) + '</span>' +
        '</div>' +
        '<h3 class="c-name">' + escapeHtml(current.name) + '</h3>' +
        '<div class="c-en">' + escapeHtml(current.enName) + '</div>' +
        '<p class="c-desc">' + escapeHtml(current.desc) + '</p>';
      replayEnter(cDetailEl);
    }

    function selectStar(idx) {
      activeStar = (idx + DATA.constellations.length) % DATA.constellations.length;
      renderConstellation();
      audioCtrl.playChime(activeStar);
    }

    nodesGroup.addEventListener('click', function (e) {
      var node = e.target.closest('[data-star]');
      if (!node) return;
      selectStar(Number(node.getAttribute('data-star')));
    });
    nodesGroup.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var node = e.target.closest('[data-star]');
        if (!node) return;
        e.preventDefault();
        selectStar(Number(node.getAttribute('data-star')));
      }
    });
    cPillsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-star]');
      if (!btn) return;
      selectStar(Number(btn.getAttribute('data-star')));
    });

    // Global arrow key convenience when viewing constellation or lore
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      var dir = e.key === 'ArrowRight' ? 1 : -1;
      var cRect = el('constellation').getBoundingClientRect();
      var lRect = el('lore').getBoundingClientRect();
      if (cRect.top < window.innerHeight * 0.6 && cRect.bottom > window.innerHeight * 0.35) {
        selectStar(activeStar + dir);
      } else if (lRect.top < window.innerHeight * 0.6 && lRect.bottom > window.innerHeight * 0.35) {
        activeLore = (activeLore + dir + DATA.lorePhases.length) % DATA.lorePhases.length;
        renderLore();
        audioCtrl.playChime(activeLore + 2);
      }
    });
    renderConstellation();

    // Signature Weapon & Build Guides
    var w = DATA.weapon;
    el('weapon-info').innerHTML =
      '<h3 class="weapon-name">' + escapeHtml(w.name) + '</h3>' +
      '<div class="weapon-en">' + escapeHtml(w.enName) + '</div>' +
      '<div class="weapon-meta-row">' +
      '<span class="badge badge--rarity">★★★★★</span>' +
      '<span class="badge">' + escapeHtml(w.type) + '</span>' +
      '<span class="badge badge--hydro">副词条：' + escapeHtml(w.substat) + '</span>' +
      '</div>' +
      '<div class="weapon-passive">' +
      '<div class="weapon-passive-title">特效 · ' + escapeHtml(w.passiveName) + '</div>' +
      '<p>' + escapeHtml(w.passiveDesc) + '</p>' +
      '</div>' +
      '<div class="reaction-metrics">' +
      w.highlights
        .map(function (h) {
          return '<div class="metric-chip"><span>' + escapeHtml(h.label) + '</span><strong>' + escapeHtml(h.value) + '</strong></div>';
        })
        .join('') +
      '</div>' +
      '<p class="weapon-lore">“' + escapeHtml(w.lore) + '”</p>';

    var buildTabsEl = el('build-tabs');
    var buildPanelEl = el('build-panel');
    var activeBuild = 0;

    function renderBuild() {
      buildTabsEl.innerHTML = DATA.buildGuides
        .map(function (g, idx) {
          return (
            '<button type="button" role="tab" class="tab-btn' +
            (idx === activeBuild ? ' is-active' : '') +
            '" aria-selected="' +
            (idx === activeBuild ? 'true' : 'false') +
            '" data-build="' +
            idx +
            '">' +
            escapeHtml(g.label) +
            '</button>'
          );
        })
        .join('');

      var current = DATA.buildGuides[activeBuild];
      buildPanelEl.innerHTML =
        '<h4 class="build-title">' + escapeHtml(current.title) + '</h4>' +
        '<div class="build-list">' +
        current.items
          .map(function (it) {
            return (
              '<div class="build-item">' +
              '<div class="build-slot">' + escapeHtml(it.slot) + '</div>' +
              '<div class="build-val">' + escapeHtml(it.value) + '</div>' +
              '<p class="build-note">' + escapeHtml(it.note) + '</p>' +
              '</div>'
            );
          })
          .join('') +
        '</div>';
      replayEnter(buildPanelEl);
    }

    buildTabsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-build]');
      if (!btn) return;
      activeBuild = Number(btn.getAttribute('data-build'));
      renderBuild();
      audioCtrl.playChime(activeBuild + 1);
    });
    renderBuild();

    // Voice Quotes Archive with Category Filter
    var quoteFiltersEl = el('quote-filters');
    var quoteGridEl = el('quote-grid');
    var quoteCategories = ['全部', '月光', '归乡', '愚人众'];
    var activeQuoteCat = '全部';

    function renderQuotes() {
      quoteFiltersEl.innerHTML = quoteCategories
        .map(function (cat) {
          return (
            '<button type="button" role="tab" class="tab-btn' +
            (cat === activeQuoteCat ? ' is-active' : '') +
            '" aria-selected="' +
            (cat === activeQuoteCat ? 'true' : 'false') +
            '" data-qcat="' +
            cat +
            '">' +
            escapeHtml(cat) +
            '</button>'
          );
        })
        .join('');

      var list = activeQuoteCat === '全部'
        ? DATA.quotes
        : DATA.quotes.filter(function (q) {
            return q.category === activeQuoteCat;
          });

      quoteGridEl.innerHTML = list
        .map(function (q, idx) {
          return (
            '<article class="quote-card" data-qidx="' + idx + '">' +
            '<span class="quote-cat">' + escapeHtml(q.category) + '</span>' +
            '<p class="quote-text">“' + escapeHtml(q.text) + '”</p>' +
            '<div class="quote-foot">' +
            '<span class="quote-title">' + escapeHtml(q.title) + '</span>' +
            '<span class="quote-sub">' + escapeHtml(q.sub) + '</span>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
      replayEnter(quoteGridEl);
    }

    quoteFiltersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-qcat]');
      if (!btn) return;
      activeQuoteCat = btn.getAttribute('data-qcat');
      renderQuotes();
      audioCtrl.playChime(2);
    });

    quoteGridEl.addEventListener('click', function (e) {
      var card = e.target.closest('.quote-card');
      if (!card) return;
      var idx = Number(card.getAttribute('data-qidx')) || 0;
      var rect = card.getBoundingClientRect();
      canvasCtrl.triggerRipple(rect.left + rect.width / 2, rect.top + rect.height / 2, {
        count: 3,
        maxRadius: 230
      });
      audioCtrl.playChime(idx);
    });
    renderQuotes();

    // Scroll Reveal Observer
    var revealNodes = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      revealNodes.forEach(function (node) {
        observer.observe(node);
      });
    } else {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
    }

    // Header Scroll State, Scroll-Spy & Moon-Phase Progress Rail
    var header = el('site-header');
    var navLinks = document.querySelectorAll('.nav-link[data-section]');
    var railDots = document.querySelectorAll('.rail-dot[data-target]');
    var railFill = el('moon-rail-fill');
    var sectionIds = ['hero', 'dossier', 'lore', 'combat', 'constellation', 'arsenal', 'quotes'];

    railDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var target = el(dot.getAttribute('data-target'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    function updateScrollUI() {
      var scrollY = window.scrollY || window.pageYOffset;
      header.classList.toggle('is-scrolled', scrollY > 24);

      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
      if (railFill) railFill.style.height = (ratio * 100).toFixed(1) + '%';

      var currentId = 'hero';
      var probe = scrollY + window.innerHeight * 0.36;
      for (var i = 0; i < sectionIds.length; i++) {
        var sec = el(sectionIds[i]);
        if (sec && sec.offsetTop <= probe) {
          currentId = sectionIds[i];
        }
      }

      navLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('data-section') === currentId);
      });
      railDots.forEach(function (dot) {
        dot.classList.toggle('is-active', dot.getAttribute('data-target') === currentId);
      });
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
  });
})();
