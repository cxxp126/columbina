(function () {
  window.HoyoShowcase = window.HoyoShowcase || {};

  function createAmbientAudio() {
    var ctx = null;
    var masterGain = null;
    var delayNode = null;
    var loopTimer = null;
    var isEnabled = false;
    var step = 0;
    var activeKey = 'columbina';

    var SCALES = {
      columbina: {
        loop: [293.66, 440.0, 523.25, 440.0, 349.23, 523.25, 659.25, 587.33, 261.63, 392.0, 523.25, 440.0, 220.0, 329.63, 440.0, 392.0],
        chime: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5],
        tempo: 980,
        wave: 'sine'
      },
      sandrone: {
        loop: [369.99, 440.0, 554.37, 493.88, 369.99, 554.37, 659.25, 587.33, 293.66, 440.0, 554.37, 493.88, 329.63, 493.88, 554.37, 440.0],
        chime: [554.37, 659.25, 739.99, 880.0, 987.77, 1108.73],
        tempo: 780,
        wave: 'triangle'
      },
      firefly: {
        loop: [329.63, 415.3, 493.88, 659.25, 246.94, 369.99, 493.88, 554.37, 277.18, 415.3, 493.88, 659.25, 220.0, 329.63, 415.3, 493.88],
        chime: [493.88, 554.37, 659.25, 739.99, 830.61, 987.77],
        tempo: 920,
        wave: 'sine'
      },
      remielle: {
        loop: [493.88, 622.25, 739.99, 932.33, 440.0, 622.25, 739.99, 830.61, 369.99, 493.88, 622.25, 739.99, 415.3, 554.37, 622.25, 739.99],
        chime: [622.25, 739.99, 830.61, 932.33, 987.77, 1244.51],
        tempo: 840,
        wave: 'sine'
      }
    };

    function ensureContext() {
      if (ctx) {
        if (ctx.state === 'suspended') ctx.resume();
        return true;
      }
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.22;

      var lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 1900;

      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.4;

      var feedback = ctx.createGain();
      feedback.gain.value = 0.32;

      var wetGain = ctx.createGain();
      wetGain.gain.value = 0.26;

      masterGain.connect(lowpass);
      lowpass.connect(ctx.destination);
      lowpass.connect(delayNode);
      delayNode.connect(feedback);
      feedback.connect(delayNode);
      delayNode.connect(wetGain);
      wetGain.connect(ctx.destination);
      return true;
    }

    function playTone(freq, duration, volume, type) {
      if (!ctx || !masterGain) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var env = ctx.createGain();

      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(volume, now + 0.04);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(env);
      env.connect(masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    }

    function scheduleLoop() {
      if (!isEnabled) return;
      var s = SCALES[activeKey] || SCALES.columbina;
      var note = s.loop[step % s.loop.length];
      playTone(note, 2.2, 0.2, s.wave);
      if (step % 4 === 0) {
        playTone(note * 0.5, 4.0, 0.13, 'triangle');
      }
      step += 1;
      loopTimer = window.setTimeout(scheduleLoop, s.tempo);
    }

    function toggle() {
      if (!ensureContext()) return false;
      isEnabled = !isEnabled;
      if (isEnabled) {
        masterGain.gain.setTargetAtTime(0.22, ctx.currentTime, 0.15);
        scheduleLoop();
      } else {
        window.clearTimeout(loopTimer);
        loopTimer = null;
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
      }
      return isEnabled;
    }

    function setScale(key) {
      if (SCALES[key]) {
        activeKey = key;
        step = 0;
      }
    }

    function playChime(index) {
      if (!isEnabled || !ctx) return;
      var s = SCALES[activeKey] || SCALES.columbina;
      var freq = s.chime[Math.abs(index || 0) % s.chime.length];
      playTone(freq, 1.3, 0.15, 'sine');
      playTone(freq * 1.5, 0.85, 0.045, 'triangle');
    }

    return {
      toggle: toggle,
      setScale: setScale,
      playChime: playChime,
      isPlaying: function () {
        return isEnabled;
      }
    };
  }

  window.HoyoShowcase.createAmbientAudio = createAmbientAudio;
})();
