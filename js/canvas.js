(function () {
  window.HoyoShowcase = window.HoyoShowcase || {};

  function createAmbientCanvas(canvasId) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) {
      return {
        triggerRipple: function () {},
        setTheme: function () {}
      };
    }

    var ctx = canvas.getContext('2d');
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var mode = 'lunar';
    var palette = {
      mote: 'rgba(219, 242, 253, ',
      accent: 'rgba(201, 106, 212, ',
      feather: 'rgba(239, 248, 253, ',
      ripple: 'rgba(141, 181, 241, '
    };

    var motes = [];
    var specials = [];
    var ripples = [];
    var rafId = null;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedParticles() {
      motes = [];
      specials = [];
      var moteCount = width < 760 ? 34 : 62;
      var specialCount = width < 760 ? 6 : 12;

      for (var i = 0; i < moteCount; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 2.0 + 0.7,
          vx: (Math.random() - 0.5) * 0.2,
          vy: -Math.random() * 0.26 - 0.06,
          phase: Math.random() * Math.PI * 2,
          alpha: Math.random() * 0.48 + 0.18,
          useAccent: i % 5 === 0
        });
      }

      for (var j = 0; j < specialCount; j++) {
        specials.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: Math.random() * 14 + 10,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.012,
          drift: Math.random() * 0.42 + 0.22,
          phase: Math.random() * Math.PI * 2,
          vy: (Math.random() * 0.28 + 0.16) * (mode === 'firefly' ? -1 : 1),
          alpha: Math.random() * 0.2 + 0.1
        });
      }
    }

    function setTheme(nextMode, nextPalette) {
      var modeChanged = mode !== nextMode;
      mode = nextMode || 'lunar';
      if (nextPalette) palette = nextPalette;
      if (modeChanged) seedParticles();
    }

    function triggerRipple(x, y, options) {
      var opts = options || {};
      var rx = typeof x === 'number' ? x : width * 0.5;
      var ry = typeof y === 'number' ? y : height * 0.46;
      var count = opts.count || 2;
      var baseMax = opts.maxRadius || 190;

      for (var i = 0; i < count; i++) {
        ripples.push({
          x: rx,
          y: ry,
          radius: 8 + i * 14,
          maxRadius: baseMax + i * 58,
          alpha: 0.54 - i * 0.12,
          speed: (opts.speed || 2.4) - i * 0.26,
          lineWidth: 1.65 - i * 0.35,
          diamond: mode === 'clockwork',
          useAccent: i === 1
        });
      }
    }

    function drawFeather(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.strokeStyle = palette.feather + s.alpha + ')';
      ctx.fillStyle = palette.feather + (s.alpha * 0.48) + ')';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-s.len, 0);
      ctx.quadraticCurveTo(0, -s.len * 0.32, s.len, 0);
      ctx.quadraticCurveTo(0, s.len * 0.24, -s.len, 0);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawCrystal(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.strokeStyle = palette.feather + (s.alpha + 0.08) + ')';
      ctx.lineWidth = 1;
      var r = s.len * 0.55;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.58, 0);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.58, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = palette.accent + (s.alpha + 0.12) + ')';
      ctx.fill();
      ctx.restore();
    }

    function drawFireflyOrb(s, now) {
      var glow = 0.45 + 0.55 * Math.sin(now * 2.8 + s.phase);
      var r = s.len * 0.45;
      var grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 2.6);
      grad.addColorStop(0, palette.mote + (0.72 * glow).toFixed(3) + ')');
      grad.addColorStop(0.45, palette.accent + (0.28 * glow).toFixed(3) + ')');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r * 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      var now = performance.now() * 0.001;

      // Ambient motes
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        if (!prefersReduced) {
          m.x += m.vx + Math.sin(now * 0.72 + m.phase) * 0.1;
          m.y += m.vy;
          if (m.y < -12) {
            m.y = height + 12;
            m.x = Math.random() * width;
          }
          if (m.x < -12) m.x = width + 12;
          if (m.x > width + 12) m.x = -12;
        }
        var twinkle = 0.62 + 0.38 * Math.sin(now * 2.0 + m.phase);
        var colorBase = m.useAccent ? palette.accent : palette.mote;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = colorBase + (m.alpha * twinkle).toFixed(3) + ')';
        ctx.fill();
      }

      // Character-specific floating elements
      for (var j = 0; j < specials.length; j++) {
        var s = specials[j];
        if (!prefersReduced) {
          s.y += s.vy;
          s.x += Math.sin(now * 0.65 + s.phase) * s.drift;
          s.angle += s.spin;
          if (s.vy > 0 && s.y > height + 30) {
            s.y = -30;
            s.x = Math.random() * width;
          } else if (s.vy < 0 && s.y < -30) {
            s.y = height + 30;
            s.x = Math.random() * width;
          }
        }
        if (mode === 'clockwork') {
          drawCrystal(s);
        } else if (mode === 'firefly') {
          drawFireflyOrb(s, now);
        } else {
          drawFeather(s);
        }
      }

      // Interactive ripples
      for (var k = ripples.length - 1; k >= 0; k--) {
        var rp = ripples[k];
        rp.radius += rp.speed;
        rp.alpha *= 0.972;

        if (rp.alpha < 0.015 || rp.radius > rp.maxRadius) {
          ripples.splice(k, 1);
          continue;
        }

        var rColor = rp.useAccent ? palette.accent : palette.ripple;
        ctx.strokeStyle = rColor + rp.alpha.toFixed(3) + ')';
        ctx.lineWidth = rp.lineWidth;

        ctx.beginPath();
        if (rp.diamond) {
          ctx.moveTo(rp.x, rp.y - rp.radius);
          ctx.lineTo(rp.x + rp.radius, rp.y);
          ctx.lineTo(rp.x, rp.y + rp.radius);
          ctx.lineTo(rp.x - rp.radius, rp.y);
          ctx.closePath();
        } else {
          ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        }
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(tick);
    }

    resize();
    seedParticles();
    tick();

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resize();
        seedParticles();
      }, 150);
    });

    document.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      triggerRipple(e.clientX, e.clientY, { count: 1, maxRadius: 120, speed: 2.1 });
    });

    return {
      triggerRipple: triggerRipple,
      setTheme: setTheme,
      destroy: function () {
        if (rafId) window.cancelAnimationFrame(rafId);
      }
    };
  }

  window.HoyoShowcase.createAmbientCanvas = createAmbientCanvas;
})();
