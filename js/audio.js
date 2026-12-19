(function () {
  window.ColumbinaApp = window.ColumbinaApp || {};

  // Pure Web Audio API ethereal music-box lullaby & water-drop chimes
  // Muted by default; initializes only after explicit user gesture.
  function createLunarAudio() {
    var ctx = null;
    var masterGain = null;
    var delayNode = null;
    var loopTimer = null;
    var isEnabled = false;
    var step = 0;

    // Ethereal D Dorian / minor pentatonic arpeggio notes (Hz)
    var lullaby = [
      293.66, 440.0, 523.25, 440.0,
      349.23, 523.25, 659.25, 587.33,
      261.63, 392.0, 523.25, 440.0,
      220.0, 329.63, 440.0, 392.0
    ];

    var chimeScale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

    function ensureContext() {
      if (ctx) {
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        return true;
      }
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.24;

      var lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 1800;

      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.42;

      var feedback = ctx.createGain();
      feedback.gain.value = 0.34;

      var wetGain = ctx.createGain();
      wetGain.gain.value = 0.28;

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
      env.gain.exponentialRampToValueAtTime(volume, now + 0.045);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(env);
      env.connect(masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    }

    function scheduleLoop() {
      if (!isEnabled) return;
      var note = lullaby[step % lullaby.length];
      playTone(note, 2.4, 0.22, 'sine');
      if (step % 4 === 0) {
        playTone(note * 0.5, 4.2, 0.14, 'triangle');
      }
      step += 1;
      loopTimer = window.setTimeout(scheduleLoop, 980);
    }

    function toggle() {
      if (!ensureContext()) return false;
      isEnabled = !isEnabled;
      if (isEnabled) {
        masterGain.gain.setTargetAtTime(0.24, ctx.currentTime, 0.15);
        scheduleLoop();
      } else {
        window.clearTimeout(loopTimer);
        loopTimer = null;
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
      }
      return isEnabled;
    }

    function playChime(index) {
      if (!isEnabled || !ctx) return;
      var freq = chimeScale[Math.abs(index || 0) % chimeScale.length];
      playTone(freq, 1.35, 0.16, 'sine');
      playTone(freq * 1.5, 0.9, 0.05, 'triangle');
    }

    return {
      toggle: toggle,
      playChime: playChime,
      isPlaying: function () {
        return isEnabled;
      }
    };
  }

  window.ColumbinaApp.createLunarAudio = createLunarAudio;
})();
