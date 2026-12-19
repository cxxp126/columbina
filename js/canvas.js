(function () {
  window.ColumbinaApp = window.ColumbinaApp || {};

  function createLunarCanvas(canvasId) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return { triggerRipple: function () {} };

    var ctx = canvas.getContext('2d');
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var motes = [];
    var feathers = [];
    var ripples = [];
    var rafId = null;

    function getThemeColors() {
      var theme = document.documentElement.getAttribute('data-theme');
      if (theme === 'fatui') {
        return {
          mote: 'rgba(248, 198, 210, ',
          feather: 'rgba(255, 224, 232, ',
          ripple: 'rgba(228, 125, 142, '
        };
      }
      return {
        mote: 'rgba(219, 242, 253, ',
        feather: 'rgba(239, 248, 253, ',
        ripple: 'rgba(141, 181, 241, '
      };
    }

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
      feathers = [];
      var moteCount = width < 760 ? 34 : 62;
      var featherCount = width < 760 ? 5 : 10;

      for (var i = 0; i < moteCount; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.9 + 0.6,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -Math.random() * 0.24 - 0.06,
          phase: Math.random() * Math.PI * 2,
          alpha: Math.random() * 0.45 + 0.16
        });
      }

      for (var j = 0; j < featherCount; j++) {
        feathers.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: Math.random() * 14 + 10,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.008,
          drift: Math.random() * 0.4 + 0.25,
          phase: Math.random() * Math.PI * 2,
          vy: Math.random() * 0.28 + 0.18,
          alpha: Math.random() * 0.16 + 0.08
        });
      }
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
          alpha: 0.52 - i * 0.12,
          speed: (opts.speed || 2.3) - i * 0.26,
          lineWidth: 1.6 - i * 0.35
        });
      }
    }

    function drawFeather(f, colors) {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.strokeStyle = colors.feather + f.alpha + ')';
      ctx.fillStyle = colors.feather + (f.alpha * 0.48) + ')';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-f.len, 0);
      ctx.quadraticCurveTo(0, -f.len * 0.34, f.len, 0);
      ctx.quadraticCurveTo(0, f.len * 0.26, -f.len, 0);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      var colors = getThemeColors();
      var now = performance.now() * 0.001;

      // Ambient moon motes
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        if (!prefersReduced) {
          m.x += m.vx + Math.sin(now * 0.7 + m.phase) * 0.08;
          m.y += m.vy;
          if (m.y < -12) {
            m.y = height + 12;
            m.x = Math.random() * width;
          }
          if (m.x < -12) m.x = width + 12;
          if (m.x > width + 12) m.x = -12;
        }
        var twinkle = 0.65 + 0.35 * Math.sin(now * 1.9 + m.phase);
        var a = (m.alpha * twinkle).toFixed(3);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = colors.mote + a + ')';
        ctx.fill();
      }

      // Drifting porcelain dove feathers
      for (var j = 0; j < feathers.length; j++) {
        var f = feathers[j];
        if (!prefersReduced) {
          f.y += f.vy;
          f.x += Math.sin(now * 0.65 + f.phase) * f.drift;
          f.angle += f.spin;
          if (f.y > height + 30) {
            f.y = -30;
            f.x = Math.random() * width;
          }
        }
        drawFeather(f, colors);
      }

      // Hydro "Gravity Ripples"
      for (var k = ripples.length - 1; k >= 0; k--) {
        var rp = ripples[k];
        rp.radius += rp.speed;
        rp.alpha *= 0.972;

        if (rp.alpha < 0.015 || rp.radius > rp.maxRadius) {
          ripples.splice(k, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = colors.ripple + rp.alpha.toFixed(3) + ')';
        ctx.lineWidth = rp.lineWidth;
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

    // Subtle ripple on interactive clicks anywhere on page
    document.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      triggerRipple(e.clientX, e.clientY, { count: 1, maxRadius: 120, speed: 2.0 });
    });

    return {
      triggerRipple: triggerRipple,
      destroy: function () {
        if (rafId) window.cancelAnimationFrame(rafId);
      }
    };
  }

  window.ColumbinaApp.createLunarCanvas = createLunarCanvas;
})();
