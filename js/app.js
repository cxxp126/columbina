(function () {
  window.HoyoShowcase = window.HoyoShowcase || {};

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

  function getCrestSvg(id) {
    if (id === 'sandrone') {
      return (
        '<svg viewBox="0 0 40 40" fill="none">' +
        '<circle cx="20" cy="20" r="15" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.6" />' +
        '<circle cx="20" cy="20" r="8" stroke="currentColor" stroke-width="1.3" />' +
        '<path d="M20 4v6M20 30v6M4 20h6M30 20h6M8.7 8.7l4.2 4.2M27.1 27.1l4.2 4.2M31.3 8.7l-4.2 4.2M12.9 27.1l-4.2 4.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />' +
        '<circle cx="20" cy="20" r="2.6" fill="currentColor" />' +
        '</svg>'
      );
    }
    if (id === 'firefly') {
      return (
        '<svg viewBox="0 0 40 40" fill="none">' +
        '<circle cx="20" cy="20" r="16" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="2 3" />' +
        '<path d="M20 6C24.5 13 28 16.5 34 20C28 23.5 24.5 27 20 34C15.5 27 12 23.5 6 20C12 16.5 15.5 13 20 6Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.2" />' +
        '<circle cx="20" cy="20" r="4" fill="currentColor" />' +
        '</svg>'
      );
    }
    if (id === 'remielle') {
      return (
        '<svg viewBox="0 0 40 40" fill="none">' +
        '<path d="M20 6L22.6 15.4L32 10L25.8 18.8L35 22L24.8 23.4L27 33L20 25.5L13 33L15.2 23.4L5 22L14.2 18.8L8 10L17.4 15.4L20 6Z" stroke="currentColor" stroke-width="1.15" fill="currentColor" fill-opacity="0.16" stroke-linejoin="round" />' +
        '<circle cx="20" cy="20" r="2.8" fill="currentColor" />' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 40 40" fill="none">' +
      '<circle cx="20" cy="20" r="17" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.35" stroke-dasharray="3 3" />' +
      '<path d="M24.8 9.2A12 12 0 1 0 28.4 30.2 9.4 9.4 0 1 1 24.8 9.2Z" fill="currentColor" fill-opacity="0.9" />' +
      '<path d="M12.5 14.5C15.8 15.8 17.8 17.8 19.6 20C17.1 20.6 14.8 19.8 12.2 18.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />' +
      '<circle cx="25.5" cy="14" r="1.4" fill="currentColor" />' +
      '</svg>'
    );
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
        '<circle cx="24" cy="24" r="12.5" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.14" />' +
        '<path d="M24 9.5A14.5 14.5 0 0 1 38.5 24" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />' +
        '<circle cx="24" cy="24" r="2.4" fill="currentColor" fill-opacity="0.85" />' +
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

  function getConstellationSilhouette(shape) {
    if (shape === 'clockwork') {
      return (
        '<circle cx="230" cy="180" r="118" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.14" stroke-width="1" />' +
        '<circle cx="230" cy="180" r="64" fill="none" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="6 4" />' +
        '<path d="M230 50v26M230 284v26M100 180h26M334 180h26" stroke="currentColor" stroke-opacity="0.18" stroke-width="1.2" />'
      );
    }
    if (shape === 'firefly') {
      return (
        '<path d="M230 78C178 104 128 118 92 154C138 176 176 184 230 176C284 184 322 176 368 154C332 118 282 104 230 78Z" fill="currentColor" fill-opacity="0.045" stroke="currentColor" stroke-opacity="0.14" />' +
        '<path d="M230 176C202 214 166 244 134 268C178 266 210 250 230 226C250 250 282 266 326 268C294 244 258 214 230 176Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.11" />'
      );
    }
    if (shape === 'seraph') {
      return (
        '<path d="M230 162C176 112 122 102 68 134C106 170 156 196 230 200C304 196 354 170 392 134C338 102 284 112 230 162Z" fill="currentColor" fill-opacity="0.045" stroke="currentColor" stroke-opacity="0.14" />' +
        '<path d="M230 198L230 296M180 218L230 264L280 218" stroke="currentColor" stroke-opacity="0.13" fill="none" />'
      );
    }
    return (
      '<path d="M110 130C156 96 198 76 238 82C264 86 286 112 312 128C338 144 368 176 382 222C340 218 296 226 254 246C212 266 164 274 126 266C150 232 162 204 166 178C144 170 124 152 110 130Z" fill="currentColor" fill-opacity="0.035" stroke="currentColor" stroke-opacity="0.12" stroke-width="0.9" />'
    );
  }

  function getWeaponEmblemSvg(style) {
    if (style === 'clockwork') {
      return (
        '<svg class="weapon-emblem" viewBox="0 0 240 240" fill="none">' +
        '<circle cx="120" cy="120" r="96" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 6" class="spin-slow" />' +
        '<circle cx="120" cy="120" r="68" stroke="var(--accent-gold)" stroke-opacity="0.45" stroke-width="1.3" />' +
        '<path d="M120 26L134 94L120 212L106 94L120 26Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.6" />' +
        '<circle cx="120" cy="94" r="18" fill="var(--bg-deep)" stroke="var(--accent-gold)" stroke-width="2" />' +
        '<circle cx="120" cy="94" r="7" fill="var(--accent-bright)" />' +
        '<path d="M74 94H166" stroke="var(--accent-gold)" stroke-width="1.8" stroke-linecap="round" />' +
        '<path d="M90 66L150 122M150 66L90 122" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.1" />' +
        '</svg>'
      );
    }
    return (
      '<svg class="weapon-emblem" viewBox="0 0 240 240" fill="none">' +
      '<circle cx="120" cy="120" r="94" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="3 6" class="spin-slow" />' +
      '<circle cx="120" cy="120" r="56" stroke="var(--accent-secondary)" stroke-opacity="0.52" stroke-width="1.4" />' +
      '<path d="M120 112C82 68 48 64 24 88C54 116 84 134 120 138C156 134 186 116 216 88C192 64 158 68 120 112Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.4" />' +
      '<path d="M120 124C98 158 76 176 48 184C76 196 102 188 120 164C138 188 164 196 192 184C164 176 142 158 120 124Z" fill="var(--accent-secondary)" fill-opacity="0.16" stroke="var(--accent-secondary)" stroke-width="1.2" />' +
      '<circle cx="120" cy="120" r="20" fill="var(--bg-deep)" stroke="var(--accent-bright)" stroke-width="1.8" />' +
      '<circle cx="120" cy="120" r="8" fill="var(--accent-secondary)" />' +
      '</svg>'
    );
  }

  document.addEventListener('DOMContentLoaded', function () {
    var CHARACTERS = window.HoyoShowcase.CHARACTERS || [];
    if (!CHARACTERS.length) return;

    var canvasCtrl = window.HoyoShowcase.createAmbientCanvas('moon-canvas');
    var audioCtrl = window.HoyoShowcase.createAmbientAudio();

    var state = {
      charIdx: 0,
      mood: 'primary',
      cv: 0,
      peer: 0,
      lore: 0,
      talent: 0,
      reaction: 0,
      star: 0,
      build: 0,
      quoteCat: '全部'
    };

    function getChar() {
      return CHARACTERS[state.charIdx] || CHARACTERS[0];
    }

    function applyThemeVars(char, moodKey) {
      var themeObj = char.themes[moodKey] || char.themes.primary;
      var root = document.documentElement;
      root.setAttribute('data-char', char.id);
      root.setAttribute('data-mood', moodKey);
      Object.keys(themeObj.vars).forEach(function (k) {
        root.style.setProperty(k, themeObj.vars[k]);
      });
      el('theme-label').textContent = themeObj.name;
      canvasCtrl.setTheme(themeObj.mode, themeObj.canvas);
    }

    function renderCharacterSwitchers() {
      var navHtml = CHARACTERS.map(function (c, idx) {
        return (
          '<button type="button" class="char-nav-btn' + (idx === state.charIdx ? ' is-active' : '') +
          '" data-char-idx="' + idx + '">' +
          '<i class="char-dot" style="background:' + c.accentDot + ';box-shadow:0 0 8px ' + c.accentDot + '"></i>' +
          '<span>' + escapeHtml(c.meta.cnName) + '</span>' +
          '</button>'
        );
      }).join('');
      el('char-nav').innerHTML = navHtml;

      el('mobile-char-grid').innerHTML = CHARACTERS.map(function (c, idx) {
        return (
          '<button type="button" class="mobile-char-btn' + (idx === state.charIdx ? ' is-active' : '') +
          '" data-char-idx="' + idx + '">' +
          '<i class="char-dot" style="background:' + c.accentDot + '"></i>' +
          '<span><strong>' + escapeHtml(c.meta.cnName) + '</strong><small>' + escapeHtml(c.game) + '</small></span>' +
          '</button>'
        );
      }).join('');

      el('roster-strip').innerHTML = CHARACTERS.map(function (c, idx) {
        var active = idx === state.charIdx;
        return (
          '<button type="button" role="tab" aria-selected="' + (active ? 'true' : 'false') +
          '" class="roster-card' + (active ? ' is-active' : '') +
          '" style="--roster-accent:' + c.accentDot + '" data-char-idx="' + idx + '">' +
          '<div class="roster-thumb-wrap">' +
          '<img src="' + escapeHtml(c.artPath) + '" alt="' + escapeHtml(c.meta.cnName) +
          '" class="roster-thumb" style="object-position:' + escapeHtml(c.thumbPos) + '" loading="eager" />' +
          '</div>' +
          '<div class="roster-meta">' +
          '<span class="roster-game">' + escapeHtml(c.game) + '</span>' +
          '<strong class="roster-name">' + escapeHtml(c.meta.cnName) + '</strong>' +
          '<span class="roster-title">' + escapeHtml(c.meta.title) + '</span>' +
          '</div>' +
          '</button>'
        );
      }).join('');
    }

    function renderHero(c) {
      el('brand-crest').innerHTML = getCrestSvg(c.id);
      el('brand-title').textContent = c.brandTitle;
      el('brand-sub').textContent = c.brandSub;

      var frame = el('hero-parallax');
      frame.className = 'portrait-frame art--' + (c.artLayout || 'wide');
      var img = el('hero-portrait');
      img.classList.remove('is-ready');
      img.src = c.artPath;
      img.alt = c.artAlt;
      if (img.complete) {
        img.classList.add('is-ready');
      } else {
        img.onload = function () {
          img.classList.add('is-ready');
        };
      }

      el('cap-left-label').textContent = c.meta.captionLeft.label;
      el('cap-left-value').textContent = c.meta.captionLeft.value;
      el('cap-right-label').textContent = c.meta.captionRight.label;
      el('cap-right-value').textContent = c.meta.captionRight.value;

      el('hero-eyebrow').textContent = c.meta.eyebrow;
      el('hero-title-cn').textContent = c.meta.cnName;
      el('hero-title-en').textContent = c.meta.enName;
      el('hero-tagline').textContent = c.meta.tagline;
      el('hero-intro').textContent = c.meta.intro;
      el('hero-primary-cta').textContent = c.meta.primaryCta;
      el('hero-ripple-cta').textContent = c.meta.rippleCta;

      el('hero-badges').innerHTML = c.meta.badges
        .map(function (b) {
          var cls = 'badge';
          if (b.type === 'rarity') cls += ' badge--rarity';
          if (b.type === 'element') cls += ' badge--hydro';
          return '<span class="' + cls + '">' + escapeHtml(b.text) + '</span>';
        })
        .join('');

      el('hero-meta-strip').innerHTML = c.meta.quickMeta
        .map(function (m) {
          return '<div><span class="meta-k">' + escapeHtml(m.k) + '</span><span class="meta-v">' + escapeHtml(m.v) + '</span></div>';
        })
        .join('');

      replayEnter(el('hero-copy'));
    }

    function renderDossier(c) {
      el('dossier-subtitle').textContent = c.meta.fullName + ' · ' + c.meta.title + '（' + c.game + '）';
      el('dossier-stats').innerHTML = c.meta.stats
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
      el('design-tags').innerHTML = c.meta.designTags
        .map(function (tag) {
          return '<span class="design-tag">' + escapeHtml(tag) + '</span>';
        })
        .join('');
      renderCv(c);
      renderPeer(c);
    }

    function renderCv(c) {
      var tabs = el('cv-tabs');
      tabs.innerHTML = c.cvList
        .map(function (cv, idx) {
          return (
            '<button type="button" role="tab" class="tab-btn' + (idx === state.cv ? ' is-active' : '') +
            '" aria-selected="' + (idx === state.cv ? 'true' : 'false') + '" data-cv="' + idx + '">' +
            escapeHtml(cv.label) + '</button>'
          );
        })
        .join('');
      var cur = c.cvList[state.cv];
      el('cv-panel').innerHTML =
        '<div class="cv-actor-row"><span class="cv-actor">' + escapeHtml(cur.actor) +
        '</span><span class="cv-title">' + escapeHtml(cur.title) + '</span></div>' +
        '<blockquote class="cv-sample">' + escapeHtml(cur.sample) + '</blockquote>' +
        '<p class="cv-notes">' + escapeHtml(cur.notes) + '</p>';
      replayEnter(el('cv-panel'));
    }

    function renderPeer(c) {
      var item = c.peerQuotes[state.peer];
      el('peer-content').innerHTML =
        '<span class="peer-badge">✦ ' + escapeHtml(item.badge) + '</span>' +
        '<p class="peer-quote">“' + escapeHtml(item.quote) + '”</p>' +
        '<div class="peer-footer">' +
        '<div><span class="peer-speaker">' + escapeHtml(item.speaker) + '</span>' +
        '<span class="peer-role">' + escapeHtml(item.role) + '</span></div>' +
        '<span class="peer-tag">' + escapeHtml(item.tag) + '</span></div>';

      el('peer-dots').innerHTML = c.peerQuotes
        .map(function (_, idx) {
          return '<button type="button" class="peer-dot' + (idx === state.peer ? ' is-active' : '') +
            '" data-peer="' + idx + '" aria-label="第 ' + (idx + 1) + ' 条评价"></button>';
        })
        .join('');
      replayEnter(el('peer-content'));
    }

    function renderLore(c) {
      var ls = c.loreSection;
      el('lore-kicker').textContent = ls.kicker;
      el('lore-title').textContent = ls.title;
      el('lore-subtitle').textContent = ls.subtitle;

      var bgImg = el('lore-backdrop-img');
      if (c.loreBackdrop) {
        bgImg.src = c.loreBackdrop;
        bgImg.style.display = 'block';
      } else {
        bgImg.style.display = 'none';
      }

      el('lore-tabs').innerHTML = ls.phases
        .map(function (p, idx) {
          return (
            '<button type="button" role="tab" class="moon-tab' + (idx === state.lore ? ' is-active' : '') +
            '" aria-selected="' + (idx === state.lore ? 'true' : 'false') + '" data-lore="' + idx + '">' +
            getMoonSvg(p.moonSvgPhase) +
            '<span><span class="moon-tab-title">' + escapeHtml(p.phase) +
            '</span><span class="moon-tab-sub">' + escapeHtml(p.subtitle) + '</span></span></button>'
          );
        })
        .join('');

      var cur = ls.phases[state.lore];
      el('lore-panel').innerHTML =
        '<div class="lore-grid">' +
        '<div class="lore-text">' +
        '<span class="lore-era">' + escapeHtml(cur.era) + '</span>' +
        '<h3 class="lore-heading">' + escapeHtml(cur.heading) + '</h3>' +
        cur.paragraphs.map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('') +
        '<blockquote class="lore-motto">' + escapeHtml(cur.motto) + '</blockquote>' +
        '</div>' +
        '<div class="lore-meta-box">' +
        cur.details.map(function (d) {
          return '<div class="lore-meta-row"><span class="lore-meta-label">' + escapeHtml(d.label) +
            '</span><span class="lore-meta-value">' + escapeHtml(d.value) + '</span></div>';
        }).join('') +
        '</div></div>';
      replayEnter(el('lore-panel'));
    }

    function renderCombat(c) {
      var cs = c.combatSection;
      el('combat-kicker').textContent = cs.kicker;
      el('combat-title').textContent = cs.title;
      el('combat-subtitle').textContent = cs.subtitle;
      el('lab-en').textContent = cs.labEn;
      el('lab-title').textContent = cs.labTitle;
      el('orbit-core-label').textContent = cs.coreLabel;
      el('orbit-core-sub').textContent = cs.coreSub;

      el('talent-tabs').innerHTML = cs.talents
        .map(function (t, idx) {
          return (
            '<button type="button" role="tab" class="talent-tab' + (idx === state.talent ? ' is-active' : '') +
            '" aria-selected="' + (idx === state.talent ? 'true' : 'false') + '" data-talent="' + idx + '">' +
            '<span class="talent-tab-key">' + escapeHtml(t.key) + '</span>' +
            '<span class="talent-tab-name">' + escapeHtml(t.type) + '</span></button>'
          );
        })
        .join('');

      var t = cs.talents[state.talent];
      el('talent-detail').innerHTML =
        '<div class="talent-head">' +
        '<div class="talent-icon-badge">' + getTalentIcon(t.icon) + '</div>' +
        '<div><div class="talent-type">' + escapeHtml(t.type) + '</div>' +
        '<h4 class="talent-name">' + escapeHtml(t.name) + '</h4>' +
        '<div class="talent-en">' + escapeHtml(t.enName) + '</div></div></div>' +
        '<p class="talent-summary">' + escapeHtml(t.summary) + '</p>' +
        '<div class="mech-list">' +
        t.mechanics.map(function (m) {
          return '<div class="mech-item"><div class="mech-label">' + escapeHtml(m.label) +
            '</div><p class="mech-text">' + escapeHtml(m.text) + '</p></div>';
        }).join('') +
        '</div>' +
        '<div class="tag-row">' + t.tags.map(function (tag) {
          return '<span class="chip">' + escapeHtml(tag) + '</span>';
        }).join('') + '</div>';
      replayEnter(el('talent-detail'));

      renderReaction(c);
    }

    function renderReaction(c) {
      var cs = c.combatSection;
      var r = cs.reactions[state.reaction];
      el('reaction-aura').style.background = r.glow;
      var op = el('orbit-partner');
      op.textContent = r.partner;
      op.style.borderColor = r.color;
      op.style.boxShadow = '0 0 24px ' + r.glow;
      op.style.color = r.color;

      el('reaction-pills').innerHTML = cs.reactions
        .map(function (item, idx) {
          var active = idx === state.reaction;
          return (
            '<button type="button" role="tab" class="reaction-pill' + (active ? ' is-active' : '') +
            '" style="' + (active ? 'background:' + item.color + ';box-shadow:0 0 22px ' + item.glow + ';' : '') +
            '" aria-selected="' + (active ? 'true' : 'false') + '" data-reaction="' + idx + '">' +
            escapeHtml(item.name) + '</button>'
          );
        })
        .join('');

      el('reaction-detail').innerHTML =
        '<div class="reaction-title"><h4 style="color:' + r.color + '">' + escapeHtml(r.name) +
        '</h4><span>' + escapeHtml(r.elements) + ' · ' + escapeHtml(r.enName) + '</span></div>' +
        '<div class="reaction-block"><span class="reaction-block-label">' + escapeHtml(r.block1Label) +
        '</span><p>' + escapeHtml(r.block1Text) + '</p></div>' +
        '<div class="reaction-block"><span class="reaction-block-label">' + escapeHtml(r.block2Label) +
        '</span><p>' + escapeHtml(r.block2Text) + '</p></div>' +
        '<div class="reaction-block"><span class="reaction-block-label">' + escapeHtml(r.block3Label) +
        '</span><p>' + escapeHtml(r.block3Text) + '</p></div>' +
        '<div class="reaction-metrics">' +
        r.metrics.map(function (m) {
          return '<div class="metric-chip"><span>' + escapeHtml(m.label) + '</span><strong>' + escapeHtml(m.value) + '</strong></div>';
        }).join('') + '</div>';
      replayEnter(el('reaction-detail'));
    }

    function renderConstellation(c) {
      var con = c.constellationSection;
      el('constellation-kicker').textContent = con.kicker;
      el('constellation-title').textContent = con.title;
      el('constellation-subtitle').textContent = con.subtitle;
      el('legend-key-text').textContent = con.keyLegend;
      el('legend-std-text').textContent = con.stdLegend;

      el('constellation-silhouette').innerHTML = getConstellationSilhouette(con.shape);
      el('constellation-dust').innerHTML = [
        [56, 78, 1.3], [92, 232, 1], [166, 52, 1.4], [274, 62, 1.1],
        [368, 92, 1.5], [404, 154, 1.2], [388, 292, 1.3], [298, 314, 1],
        [182, 318, 1.4], [74, 304, 1.2], [44, 178, 1], [248, 166, 1.1]
      ].map(function (pt) {
        return '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + pt[2] + '" fill="currentColor" />';
      }).join('');

      el('constellation-links').innerHTML = con.links
        .map(function (pair) {
          var a = con.nodes[pair[0]];
          var b = con.nodes[pair[1]];
          return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y +
            '" stroke="currentColor" stroke-opacity="0.34" stroke-width="1.2" />';
        })
        .join('');

      el('constellation-nodes').innerHTML = con.nodes
        .map(function (n, idx) {
          var active = idx === state.star;
          var color = n.key ? 'var(--accent-gold)' : 'currentColor';
          return (
            '<g class="star-node' + (active ? ' is-active' : '') +
            '" tabindex="0" role="button" aria-label="' + escapeHtml(con.unitPrefix + n.level + ' ' + n.name) +
            '" data-star="' + idx + '">' +
            '<circle class="star-halo" cx="' + n.x + '" cy="' + n.y + '" r="22" fill="url(#starGlow)" style="color:' + color + '" />' +
            '<circle class="star-ring" cx="' + n.x + '" cy="' + n.y + '" r="16" stroke="' + color + '" stroke-width="1.1" fill="none" stroke-dasharray="3 3" />' +
            '<circle class="star-core" cx="' + n.x + '" cy="' + n.y + '" r="' + (active ? 7.5 : n.key ? 6 : 4.8) +
            '" fill="' + (active ? '#ffffff' : color) + '" />' +
            '<text class="star-label" x="' + n.x + '" y="' + (n.y - 16) + '" text-anchor="middle">' + escapeHtml(con.unitPrefix + n.level) + '</text>' +
            '</g>'
          );
        })
        .join('');

      el('constellation-pills').innerHTML = con.nodes
        .map(function (n, idx) {
          return (
            '<button type="button" class="c-pill' + (n.key ? ' c-pill--key' : '') +
            (idx === state.star ? ' is-active' : '') + '" data-star="' + idx + '">' +
            escapeHtml(con.unitPrefix + n.level) + '</button>'
          );
        })
        .join('');

      var cur = con.nodes[state.star];
      el('constellation-detail').innerHTML =
        '<div class="c-meta-row"><span class="c-level">' + escapeHtml(con.levelWord + ' ' + cur.level) +
        '</span><span class="c-tag' + (cur.key ? ' c-tag--key' : '') + '">' + escapeHtml(cur.tag) + '</span></div>' +
        '<h3 class="c-name">' + escapeHtml(cur.name) + '</h3>' +
        '<div class="c-en">' + escapeHtml(cur.enName) + '</div>' +
        '<p class="c-desc">' + escapeHtml(cur.desc) + '</p>';
      replayEnter(el('constellation-detail'));
    }

    function renderArsenal(c) {
      var ar = c.arsenalSection;
      var w = ar.weapon;
      el('arsenal-kicker').textContent = ar.kicker;
      el('arsenal-title').textContent = ar.title;
      el('arsenal-subtitle').textContent = ar.subtitle;

      var vis = el('weapon-visual');
      if (w.imagePath) {
        vis.innerHTML =
          '<div class="weapon-glow" aria-hidden="true"></div>' +
          '<img src="' + escapeHtml(w.imagePath) + '" alt="' + escapeHtml(w.imageAlt || w.name) +
          '" class="weapon-img' + (c.id === 'firefly' ? ' weapon-img--card' : '') + '" loading="lazy" decoding="async" />';
      } else {
        vis.innerHTML =
          '<div class="weapon-glow" aria-hidden="true"></div>' +
          getWeaponEmblemSvg(w.svgStyle);
      }

      el('weapon-info').innerHTML =
        '<h3 class="weapon-name">' + escapeHtml(w.name) + '</h3>' +
        '<div class="weapon-en">' + escapeHtml(w.enName) + '</div>' +
        '<div class="weapon-meta-row">' +
        '<span class="badge badge--rarity">' + escapeHtml(w.rarityLabel) + '</span>' +
        '<span class="badge">' + escapeHtml(w.type) + '</span>' +
        '<span class="badge badge--hydro">' + escapeHtml(w.substat) + '</span></div>' +
        '<div class="weapon-passive"><div class="weapon-passive-title">特效 · ' + escapeHtml(w.passiveName) +
        '</div><p>' + escapeHtml(w.passiveDesc) + '</p></div>' +
        '<div class="reaction-metrics">' +
        w.highlights.map(function (h) {
          return '<div class="metric-chip"><span>' + escapeHtml(h.label) + '</span><strong>' + escapeHtml(h.value) + '</strong></div>';
        }).join('') + '</div>' +
        '<p class="weapon-lore">“' + escapeHtml(w.lore) + '”</p>';

      renderBuild(c);
    }

    function renderBuild(c) {
      var ar = c.arsenalSection;
      el('build-tabs').innerHTML = ar.buildGuides
        .map(function (g, idx) {
          return (
            '<button type="button" role="tab" class="tab-btn' + (idx === state.build ? ' is-active' : '') +
            '" aria-selected="' + (idx === state.build ? 'true' : 'false') + '" data-build="' + idx + '">' +
            escapeHtml(g.label) + '</button>'
          );
        })
        .join('');
      var cur = ar.buildGuides[state.build];
      el('build-panel').innerHTML =
        '<h4 class="build-title">' + escapeHtml(cur.title) + '</h4>' +
        '<div class="build-list">' +
        cur.items.map(function (it) {
          return '<div class="build-item"><div class="build-slot">' + escapeHtml(it.slot) +
            '</div><div class="build-val">' + escapeHtml(it.value) +
            '</div><p class="build-note">' + escapeHtml(it.note) + '</p></div>';
        }).join('') + '</div>';
      replayEnter(el('build-panel'));
    }

    function renderQuotes(c) {
      var qs = c.quotesSection;
      el('quotes-kicker').textContent = qs.kicker;
      el('quotes-title').textContent = qs.title;
      el('quotes-subtitle').textContent = qs.subtitle;
      el('sanctuary-line').textContent = qs.closingLine;
      el('sanctuary-cta-text').textContent = qs.ctaText;

      el('quote-filters').innerHTML = qs.categories
        .map(function (cat) {
          return (
            '<button type="button" role="tab" class="tab-btn' + (cat === state.quoteCat ? ' is-active' : '') +
            '" aria-selected="' + (cat === state.quoteCat ? 'true' : 'false') + '" data-qcat="' + escapeHtml(cat) + '">' +
            escapeHtml(cat) + '</button>'
          );
        })
        .join('');

      var list = state.quoteCat === '全部'
        ? qs.quotes
        : qs.quotes.filter(function (q) { return q.category === state.quoteCat; });

      el('quote-grid').innerHTML = list
        .map(function (q, idx) {
          return (
            '<article class="quote-card" data-qidx="' + idx + '">' +
            '<span class="quote-cat">' + escapeHtml(q.category) + '</span>' +
            '<p class="quote-text">“' + escapeHtml(q.text) + '”</p>' +
            '<div class="quote-foot"><span class="quote-title">' + escapeHtml(q.title) +
            '</span><span class="quote-sub">' + escapeHtml(q.sub) + '</span></div></article>'
          );
        })
        .join('');
      replayEnter(el('quote-grid'));
    }

    function selectCharacter(idx, opts) {
      var options = opts || {};
      state.charIdx = (idx + CHARACTERS.length) % CHARACTERS.length;
      var c = getChar();
      state.mood = 'primary';
      state.cv = 0;
      state.peer = 0;
      state.lore = 0;
      state.talent = c.combatSection.defaultTalent || 0;
      state.reaction = 0;
      state.star = 0;
      state.build = 0;
      state.quoteCat = '全部';

      applyThemeVars(c, state.mood);
      audioCtrl.setScale(c.audioScale);
      renderCharacterSwitchers();
      renderHero(c);
      renderDossier(c);
      renderLore(c);
      renderCombat(c);
      renderConstellation(c);
      renderArsenal(c);
      renderQuotes(c);

      if (options.updateHash !== false && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + c.id);
      }
      if (!options.silent) {
        canvasCtrl.triggerRipple(window.innerWidth * 0.56, window.innerHeight * 0.36, {
          count: 3,
          maxRadius: 340,
          speed: 2.9
        });
        audioCtrl.playChime(state.charIdx + 1);
      }
    }

    // Event delegation for all character switchers
    document.addEventListener('click', function (e) {
      var charBtn = e.target.closest('[data-char-idx]');
      if (!charBtn) return;
      var idx = Number(charBtn.getAttribute('data-char-idx'));
      selectCharacter(idx);
      var mobileNav = el('mobile-nav');
      if (mobileNav.classList.contains('is-open')) {
        mobileNav.classList.remove('is-open');
        el('mobile-menu-btn').setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
      }
    });

    // Dual-Mood Theme Toggle
    el('theme-toggle').addEventListener('click', function () {
      state.mood = state.mood === 'primary' ? 'alt' : 'primary';
      applyThemeVars(getChar(), state.mood);
      canvasCtrl.triggerRipple(window.innerWidth * 0.5, 42, { count: 3, maxRadius: 400, speed: 3.1 });
      audioCtrl.playChime(state.mood === 'alt' ? 1 : 4);
    });

    // Audio Toggle
    var audioBtn = el('audio-toggle');
    var audioLabel = audioBtn.querySelector('.btn-label');
    audioBtn.addEventListener('click', function () {
      var playing = audioCtrl.toggle();
      audioBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      if (audioLabel) audioLabel.textContent = playing ? '旋律' : '静谧';
      if (playing) {
        var r = audioBtn.getBoundingClientRect();
        canvasCtrl.triggerRipple(r.left + r.width / 2, r.top + r.height / 2, { count: 3, maxRadius: 210 });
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

    // Hero Ripple & Closing CTA Ripple
    function bindRippleBtn(id) {
      var b = el(id);
      if (!b) return;
      b.addEventListener('click', function () {
        var r = b.getBoundingClientRect();
        canvasCtrl.triggerRipple(r.left + r.width / 2, r.top + r.height / 2, { count: 4, maxRadius: 340, speed: 2.8 });
        audioCtrl.playChime(3);
      });
    }
    bindRippleBtn('hero-ripple-btn');
    bindRippleBtn('sanctuary-ripple-btn');

    // Hero Parallax
    var heroSection = el('hero');
    var heroParallax = el('hero-parallax');
    if (heroSection && heroParallax && window.matchMedia('(pointer: fine)').matches) {
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        var dx = (e.clientX - rect.left) / rect.width - 0.5;
        var dy = (e.clientY - rect.top) / rect.height - 0.5;
        heroParallax.style.transform = 'translate3d(' + (dx * 16).toFixed(1) + 'px,' + (dy * 10).toFixed(1) + 'px,0)';
      });
      heroSection.addEventListener('pointerleave', function () {
        heroParallax.style.transform = 'translate3d(0,0,0)';
      });
    }

    // Section Interactive Handlers
    el('cv-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cv]');
      if (!btn) return;
      state.cv = Number(btn.getAttribute('data-cv'));
      renderCv(getChar());
      audioCtrl.playChime(state.cv);
    });

    el('peer-prev').addEventListener('click', function () {
      var c = getChar();
      state.peer = (state.peer - 1 + c.peerQuotes.length) % c.peerQuotes.length;
      renderPeer(c);
      audioCtrl.playChime(state.peer + 1);
    });
    el('peer-next').addEventListener('click', function () {
      var c = getChar();
      state.peer = (state.peer + 1) % c.peerQuotes.length;
      renderPeer(c);
      audioCtrl.playChime(state.peer + 1);
    });
    el('peer-dots').addEventListener('click', function (e) {
      var dot = e.target.closest('[data-peer]');
      if (!dot) return;
      state.peer = Number(dot.getAttribute('data-peer'));
      renderPeer(getChar());
      audioCtrl.playChime(state.peer);
    });

    el('lore-tabs').addEventListener('click', function (e) {
      var tab = e.target.closest('[data-lore]');
      if (!tab) return;
      state.lore = Number(tab.getAttribute('data-lore'));
      renderLore(getChar());
      audioCtrl.playChime(state.lore + 2);
    });

    el('talent-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-talent]');
      if (!btn) return;
      state.talent = Number(btn.getAttribute('data-talent'));
      renderCombat(getChar());
      audioCtrl.playChime(state.talent);
    });

    el('reaction-pills').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-reaction]');
      if (!btn) return;
      state.reaction = Number(btn.getAttribute('data-reaction'));
      renderReaction(getChar());
      var r = el('orbit-partner').getBoundingClientRect();
      canvasCtrl.triggerRipple(r.left + r.width / 2, r.top + r.height / 2, { count: 2, maxRadius: 170 });
      audioCtrl.playChime(state.reaction + 2);
    });

    function selectStar(idx) {
      var c = getChar();
      state.star = (idx + c.constellationSection.nodes.length) % c.constellationSection.nodes.length;
      renderConstellation(c);
      audioCtrl.playChime(state.star);
    }
    el('constellation-nodes').addEventListener('click', function (e) {
      var n = e.target.closest('[data-star]');
      if (n) selectStar(Number(n.getAttribute('data-star')));
    });
    el('constellation-nodes').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var n = e.target.closest('[data-star]');
        if (n) {
          e.preventDefault();
          selectStar(Number(n.getAttribute('data-star')));
        }
      }
    });
    el('constellation-pills').addEventListener('click', function (e) {
      var b = e.target.closest('[data-star]');
      if (b) selectStar(Number(b.getAttribute('data-star')));
    });

    el('build-tabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-build]');
      if (!b) return;
      state.build = Number(b.getAttribute('data-build'));
      renderBuild(getChar());
      audioCtrl.playChime(state.build + 1);
    });

    el('quote-filters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-qcat]');
      if (!b) return;
      state.quoteCat = b.getAttribute('data-qcat');
      renderQuotes(getChar());
      audioCtrl.playChime(2);
    });
    el('quote-grid').addEventListener('click', function (e) {
      var card = e.target.closest('.quote-card');
      if (!card) return;
      var r = card.getBoundingClientRect();
      canvasCtrl.triggerRipple(r.left + r.width / 2, r.top + r.height / 2, { count: 3, maxRadius: 230 });
      audioCtrl.playChime(Number(card.getAttribute('data-qidx')) || 0);
    });

    // Keyboard arrow navigation for constellation / lore
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      var dir = e.key === 'ArrowRight' ? 1 : -1;
      var cRect = el('constellation').getBoundingClientRect();
      var lRect = el('lore').getBoundingClientRect();
      if (cRect.top < window.innerHeight * 0.6 && cRect.bottom > window.innerHeight * 0.35) {
        selectStar(state.star + dir);
      } else if (lRect.top < window.innerHeight * 0.6 && lRect.bottom > window.innerHeight * 0.35) {
        var c = getChar();
        state.lore = (state.lore + dir + c.loreSection.phases.length) % c.loreSection.phases.length;
        renderLore(c);
        audioCtrl.playChime(state.lore + 2);
      }
    });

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
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
      );
      revealNodes.forEach(function (node) { observer.observe(node); });
    } else {
      revealNodes.forEach(function (node) { node.classList.add('is-visible'); });
    }

    // Header Scroll State & Progress Rail
    var header = el('site-header');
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
        if (sec && sec.offsetTop <= probe) currentId = sectionIds[i];
      }
      railDots.forEach(function (dot) {
        dot.classList.toggle('is-active', dot.getAttribute('data-target') === currentId);
      });
    }
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    // Honor URL hash on load (#sandrone, #firefly, #remielle, #columbina)
    var hash = (window.location.hash || '').replace('#', '').toLowerCase();
    var initialIdx = 0;
    for (var i = 0; i < CHARACTERS.length; i++) {
      if (CHARACTERS[i].id === hash) {
        initialIdx = i;
        break;
      }
    }
    selectCharacter(initialIdx, { silent: true, updateHash: false });
  });
})();
