    // =========================================================================
    // 3. WEB AUDIO SFX & DYNAMIC PER-BIOME PROCEDURAL MUSIC
    // =========================================================================
    let audioCtx = null;
    let muted = false;
    let musicEnabled = true;
    let musicTimerId = null;
    let musicStep = 0;
    let musicMasterGain = null;
    const SINGLE_MUSIC_THEME = {
      bpm: 110, leadWave: 'sawtooth', bassWave: 'triangle', drums: true, leadVol: 0.036,
      melody: [440.0, 0, 493.88, 523.25, 0, 440.0, 392.0, 0, 440.0, 0, 523.25, 587.33, 659.25, 0, 523.25, 0],
      bass:   [110.0, 110.0, 130.81, 130.81, 146.83, 146.83, 123.47, 110.0]
    };

    function initAudio() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      if (audioCtx && !musicMasterGain) {
        musicMasterGain = audioCtx.createGain();
        musicMasterGain.gain.setValueAtTime(musicEnabled && !muted ? 0.85 : 0, audioCtx.currentTime);
        musicMasterGain.connect(audioCtx.destination);
      }
    }

    function playMusicTick() {
      if (!musicEnabled || muted || !audioCtx || !musicMasterGain) return;
      const theme = SINGLE_MUSIC_THEME;
      const t = audioCtx.currentTime;
      const stepDur = (60 / theme.bpm) / 2; // eighth notes

      // Melody note
      const note = theme.melody[musicStep % theme.melody.length];
      if (note > 0) {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        const f = audioCtx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(theme.leadWave === 'sawtooth' ? 1200 : 2800, t);
        o.type = theme.leadWave;
        o.frequency.setValueAtTime(note, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(theme.leadVol, t + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, t + stepDur * 1.45);
        o.connect(f); f.connect(g); g.connect(musicMasterGain);
        o.start(t); o.stop(t + stepDur * 1.5);
      }

      // Bassline on quarter-note beats
      if (musicStep % 2 === 0) {
        const bNote = theme.bass[(musicStep / 2) % theme.bass.length];
        if (bNote > 0) {
          const bo = audioCtx.createOscillator();
          const bg = audioCtx.createGain();
          const bf = audioCtx.createBiquadFilter();
          bf.type = 'lowpass';
          bf.frequency.setValueAtTime(420, t);
          bo.type = theme.bassWave;
          bo.frequency.setValueAtTime(bNote, t);
          bg.gain.setValueAtTime(0.0001, t);
          bg.gain.linearRampToValueAtTime(0.048, t + 0.02);
          bg.gain.exponentialRampToValueAtTime(0.0001, t + stepDur * 1.8);
          bo.connect(bf); bf.connect(bg); bg.connect(musicMasterGain);
          bo.start(t); bo.stop(t + stepDur * 1.85);
        }
      }

      // Soft kick drum on downbeats
      if (theme.drums && musicStep % 4 === 0) {
        const ko = audioCtx.createOscillator();
        const kg = audioCtx.createGain();
        ko.type = 'sine';
        ko.frequency.setValueAtTime(115, t);
        ko.frequency.exponentialRampToValueAtTime(42, t + 0.11);
        kg.gain.setValueAtTime(0.09, t);
        kg.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
        ko.connect(kg); kg.connect(musicMasterGain);
        ko.start(t); ko.stop(t + 0.15);
      }

      musicStep = (musicStep + 1) % 16;
    }

    function stopBgMusic() {
      if (musicTimerId) {
        clearInterval(musicTimerId);
        musicTimerId = null;
      }
    }

    function startBgMusic() {
      if (!musicEnabled || muted) return;
      try {
        initAudio();
        if (!audioCtx) return;
        if (musicMasterGain) musicMasterGain.gain.setValueAtTime(0.85, audioCtx.currentTime);
        stopBgMusic();
        const intervalMs = Math.round(((60 / SINGLE_MUSIC_THEME.bpm) / 2) * 1000);
        playMusicTick();
        musicTimerId = setInterval(playMusicTick, intervalMs);
      } catch (e) {}
    }

    function setMusicBiome() {
      // Single unified soundtrack (#3 Mysterious Relic Chase) for the whole game
      if (musicEnabled && !muted && !musicTimerId) startBgMusic();
    }

    function toggleMusic() {
      musicEnabled = !musicEnabled;
      const icon = document.getElementById('music-icon');
      if (icon) icon.textContent = musicEnabled ? '🎵' : '🔇';
      showToast(musicEnabled ? 'Music Enabled' : 'Music Muted');
      if (!musicEnabled) {
        stopBgMusic();
        if (musicMasterGain && audioCtx) {
          try { musicMasterGain.gain.setValueAtTime(0, audioCtx.currentTime); } catch (e) {}
        }
      } else {
        startBgMusic();
      }
    }

    function toggleMute() {
      muted = !muted;
      const icon = document.getElementById('mute-icon');
      if (icon) icon.textContent = muted ? '🔇' : '🔊';
      if (muted) {
        stopBgMusic();
        if (typeof stopVoiceLine === 'function') stopVoiceLine();
        if (typeof stopAmbientAnimalSounds === 'function') stopAmbientAnimalSounds();
        if (musicMasterGain && audioCtx) {
          try { musicMasterGain.gain.setValueAtTime(0, audioCtx.currentTime); } catch (e) {}
        }
      } else {
        sfxClick();
        if (musicEnabled) startBgMusic();
      }
    }

    function sfxClick() {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(540, t);
        o.frequency.exponentialRampToValueAtTime(300, t + 0.045);
        g.gain.setValueAtTime(0.055, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + 0.06);
      } catch (e) {}
    }

    function sfxMapTransition() {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        // 1. Crisp parchment unfurl rustle
        const rustleDur = 0.28;
        const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * rustleDur), audioCtx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / d.length) * Math.PI);
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        const bp = audioCtx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1400, t);
        bp.frequency.exponentialRampToValueAtTime(2600, t + rustleDur);
        bp.Q.value = 1.4;
        const rg = audioCtx.createGain();
        rg.gain.setValueAtTime(0.001, t);
        rg.gain.linearRampToValueAtTime(0.09, t + 0.06);
        rg.gain.exponentialRampToValueAtTime(0.001, t + rustleDur);
        src.connect(bp); bp.connect(rg); rg.connect(audioCtx.destination);
        src.start(t);

        // 2. Rhythmic red-ink dotted trail ticks (8 measured nib taps across the 1.12s journey)
        for (let k = 0; k < 8; k++) {
          const tk = t + 0.26 + k * 0.135;
          const to = audioCtx.createOscillator();
          const tg = audioCtx.createGain();
          to.type = 'triangle';
          to.frequency.setValueAtTime(600 + k * 34, tk);
          to.frequency.exponentialRampToValueAtTime(330 + k * 20, tk + 0.036);
          tg.gain.setValueAtTime(0.032, tk);
          tg.gain.exponentialRampToValueAtTime(0.0008, tk + 0.042);
          to.connect(tg); tg.connect(audioCtx.destination);
          to.start(tk); to.stop(tk + 0.046);
        }

        // 3. Snappy adventure brass/pin arrival sting right as Jagger's hat touches down
        const landT = t + 1.38;
        [523.25, 659.25].forEach((freq, idx) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(freq, landT + idx * 0.065);
          g.gain.setValueAtTime(0.001, landT + idx * 0.065);
          g.gain.linearRampToValueAtTime(0.078, landT + idx * 0.065 + 0.018);
          g.gain.exponentialRampToValueAtTime(0.0008, landT + idx * 0.065 + 0.28);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(landT + idx * 0.065); o.stop(landT + idx * 0.065 + 0.3);
        });
      } catch (e) {}
    }

    function sfxStoneGrind(dur = 0.55) {
      if (muted) return;
      try {
        initAudio();
        const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * dur), audioCtx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
        const src = audioCtx.createBufferSource(); src.buffer = buf;
        const f = audioCtx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260;
        const g = audioCtx.createGain();
        g.gain.setValueAtTime(0.12, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        src.connect(f); f.connect(g); g.connect(audioCtx.destination);
        src.start();
      } catch (e) {}
    }

    function sfxEscape(score) {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        const notes = score >= 800 ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25];
        notes.forEach((n, i) => {
          const o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(n, t + i * 0.065);
          g.gain.setValueAtTime(0.11, t + i * 0.065);
          g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.065 + 0.35);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(t + i * 0.065); o.stop(t + i * 0.065 + 0.38);
        });
      } catch (e) {}
    }

    function sfxWahoo() {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(380, t);
        o.frequency.exponentialRampToValueAtTime(760, t + 0.14);
        o.frequency.exponentialRampToValueAtTime(620, t + 0.24);
        g.gain.setValueAtTime(0.1, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + 0.3);
      } catch (e) {}
    }

    function sfxDoorSlam() {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(120, t);
        o.frequency.exponentialRampToValueAtTime(36, t + 0.24);
        g.gain.setValueAtTime(0.28, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + 0.3);
      } catch (e) {}
    }

    function sfxCreatureCrush(weight = 1) {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = weight >= 2 ? 'sawtooth' : 'triangle';
        o.frequency.setValueAtTime(weight >= 2 ? 130 : 250, t);
        o.frequency.exponentialRampToValueAtTime(weight >= 2 ? 38 : 95, t + 0.16);
        g.gain.setValueAtTime(Math.min(0.16, 0.05 + weight * 0.03), t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + 0.21);
      } catch (e) {}
    }

    function sfxSplat() {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(190, t);
        o.frequency.exponentialRampToValueAtTime(48, t + 0.26);
        g.gain.setValueAtTime(0.22, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + 0.32);
      } catch (e) {}
    }

    function sfxBananaSlip() {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(420, t);
        o.frequency.exponentialRampToValueAtTime(980, t + 0.14);
        o.frequency.exponentialRampToValueAtTime(280, t + 0.32);
        g.gain.setValueAtTime(0.14, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + 0.36);
      } catch (e) {}
    }

    function sfxTrapDrop() {
      if (muted) return;
      try {
        initAudio();
        const t = audioCtx.currentTime;
        const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.65), audioCtx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
        const noise = audioCtx.createBufferSource(); noise.buffer = buf;
        const bp = audioCtx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1100, t);
        bp.frequency.exponentialRampToValueAtTime(160, t + 0.6);
        bp.Q.value = 1.4;
        const ng = audioCtx.createGain();
        ng.gain.setValueAtTime(0.22, t);
        ng.gain.exponentialRampToValueAtTime(0.001, t + 0.64);
        noise.connect(bp); bp.connect(ng); ng.connect(audioCtx.destination);
        noise.start(t);

        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(240, t);
        o.frequency.exponentialRampToValueAtTime(42, t + 0.55);
        g.gain.setValueAtTime(0.18, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.62);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + 0.65);

        const thud = audioCtx.createOscillator(), tg = audioCtx.createGain();
        thud.type = 'triangle';
        thud.frequency.setValueAtTime(92, t + 0.58);
        thud.frequency.exponentialRampToValueAtTime(26, t + 0.9);
        tg.gain.setValueAtTime(0.001, t);
        tg.gain.setValueAtTime(0.32, t + 0.58);
        tg.gain.exponentialRampToValueAtTime(0.001, t + 0.94);
        thud.connect(tg); tg.connect(audioCtx.destination);
        thud.start(t + 0.56); thud.stop(t + 0.96);
      } catch (e) {}
    }

    // =========================================================================
    // 3b. PLUG-AND-PLAY JAGGER VOICE LINE ENGINE (assets/voices/*.mp3)
    // =========================================================================
    const JAGGER_VOICES = {
      polar_bear:  ["What ever you do don't stress about global warming just keep your cool.mp3"],
      olympus:     ["Zap me sky daddy.mp3", "Chill out Poseidon.mp3"],
      spooky:      ["This is soo spooky.mp3"],
      odd_beast:   ["Aren't you an odd looking thing.mp3"],
      swagger:     ["Nothing can stop this groove.mp3", "Can't stop the feeling.mp3", "When does this get hard.mp3"],
      real_jagger: ["Time you met the real jagger.mp3"],
      too_close:   ["Ohh Too Close.mp3"],
      woohoo:      ["Woohoo!.mp3"],
      krillions:   ["I can't die I still got plenty of krillions to play.mp3"]
    };

    let activeVoiceAudio = null;
    let lastVoiceTs = 0;
    let voicePlayCounts = {};

    function resetVoiceCounts() {
      voicePlayCounts = {};
    }

    function playVoiceLine(category, opts = {}) {
      if (muted) return;
      const list = JAGGER_VOICES[category];
      if (!list || !list.length) return;
      const now = Date.now();
      const cooldown = opts.cooldown ?? 2400;
      if (!opts.force && now - lastVoiceTs < cooldown) return;

      // Filter to clips that haven't hit their per-run limit (max 2 for Woohoo!, max 1 for all others)
      const eligible = (opts.file ? [opts.file] : list).filter(f => {
        const limit = f === 'Woohoo!.mp3' ? 2 : 1;
        return (voicePlayCounts[f] || 0) < limit;
      });
      if (!eligible.length) return;

      const file = eligible[Math.floor(Math.random() * eligible.length)];
      try {
        if (activeVoiceAudio) {
          activeVoiceAudio.pause();
          activeVoiceAudio = null;
        }
        const a = new Audio(`assets/voices/${encodeURIComponent(file)}`);
        a.volume = opts.volume ?? 0.42;
        activeVoiceAudio = a;
        lastVoiceTs = now;
        voicePlayCounts[file] = (voicePlayCounts[file] || 0) + 1;
        a.play().catch(() => { /* silently skip if file not dropped in yet */ });
      } catch (e) {}
    }

    function stopVoiceLine() {
      if (activeVoiceAudio) {
        try { activeVoiceAudio.pause(); } catch (e) {}
        activeVoiceAudio = null;
      }
    }

    // =========================================================================
    // 3c. PROCEDURAL AMBIENT ANIMAL SOUND EFFECTS ENGINE
    // =========================================================================
    let animalSoundTimer = null;

    function createNoiseBuffer(dur) {
      const len = Math.max(1, Math.floor(audioCtx.sampleRate * dur));
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return buf;
    }

    function sfxAnimalCall(kind) {
      if (muted) return;
      // Don't interrupt Jagger while he's speaking a voice line
      if (activeVoiceAudio && !activeVoiceAudio.paused && !activeVoiceAudio.ended) return;
      try {
        initAudio();
        if (!audioCtx || audioCtx.state !== 'running') return;
        const t = audioCtx.currentTime;

        if (kind === 'lion') {
          // Deep resonant savannah lion roar (guttural vibrato + chesty formant sweep + breath noise)
          const dur = 1.15;
          const o1 = audioCtx.createOscillator();
          const o2 = audioCtx.createOscillator();
          const lfo = audioCtx.createOscillator();
          const lfoGain = audioCtx.createGain();
          const bp = audioCtx.createBiquadFilter();
          const g = audioCtx.createGain();

          o1.type = 'sawtooth';
          o1.frequency.setValueAtTime(148, t);
          o1.frequency.exponentialRampToValueAtTime(112, t + 0.35);
          o1.frequency.exponentialRampToValueAtTime(64, t + dur);

          o2.type = 'triangle';
          o2.frequency.setValueAtTime(74, t);
          o2.frequency.exponentialRampToValueAtTime(48, t + dur);

          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(26, t);
          lfo.frequency.linearRampToValueAtTime(16, t + dur);
          lfoGain.gain.setValueAtTime(18, t);
          lfo.connect(lfoGain);
          lfoGain.connect(o1.frequency);

          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(420, t);
          bp.frequency.exponentialRampToValueAtTime(190, t + dur);
          bp.Q.value = 1.6;

          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.14, t + 0.14);
          g.gain.exponentialRampToValueAtTime(0.09, t + 0.55);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

          o1.connect(bp); o2.connect(bp); bp.connect(g); g.connect(audioCtx.destination);
          o1.start(t); o2.start(t); lfo.start(t);
          o1.stop(t + dur + 0.03); o2.stop(t + dur + 0.03); lfo.stop(t + dur + 0.03);

          // Breathy roar air layer
          const n = audioCtx.createBufferSource();
          n.buffer = createNoiseBuffer(dur);
          const nf = audioCtx.createBiquadFilter();
          nf.type = 'bandpass';
          nf.frequency.setValueAtTime(520, t);
          nf.frequency.exponentialRampToValueAtTime(220, t + dur);
          nf.Q.value = 1.2;
          const ng = audioCtx.createGain();
          ng.gain.setValueAtTime(0.0001, t);
          ng.gain.linearRampToValueAtTime(0.07, t + 0.16);
          ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          n.connect(nf); nf.connect(ng); ng.connect(audioCtx.destination);
          n.start(t);
        } else if (kind === 'bear') {
          // Heavy sub-bass polar bear growl / snarl
          const dur = 1.05;
          const o = audioCtx.createOscillator();
          const lfo = audioCtx.createOscillator();
          const lfoG = audioCtx.createGain();
          const lp = audioCtx.createBiquadFilter();
          const g = audioCtx.createGain();

          o.type = 'sawtooth';
          o.frequency.setValueAtTime(98, t);
          o.frequency.exponentialRampToValueAtTime(76, t + 0.45);
          o.frequency.exponentialRampToValueAtTime(46, t + dur);

          lfo.frequency.setValueAtTime(22, t);
          lfoG.gain.setValueAtTime(14, t);
          lfo.connect(lfoG); lfoG.connect(o.frequency);

          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(340, t);
          lp.frequency.exponentialRampToValueAtTime(150, t + dur);

          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.16, t + 0.12);
          g.gain.setValueAtTime(0.11, t + 0.45);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

          o.connect(lp); lp.connect(g); g.connect(audioCtx.destination);
          o.start(t); lfo.start(t);
          o.stop(t + dur + 0.03); lfo.stop(t + dur + 0.03);

          const n = audioCtx.createBufferSource();
          n.buffer = createNoiseBuffer(dur);
          const nf = audioCtx.createBiquadFilter();
          nf.type = 'lowpass'; nf.frequency.value = 320;
          const ng = audioCtx.createGain();
          ng.gain.setValueAtTime(0.0001, t);
          ng.gain.linearRampToValueAtTime(0.08, t + 0.14);
          ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          n.connect(nf); nf.connect(ng); ng.connect(audioCtx.destination);
          n.start(t);
        } else if (kind === 'eagle') {
          // Piercing soaring bald eagle cry
          const dur = 0.72;
          const o = audioCtx.createOscillator();
          const vib = audioCtx.createOscillator();
          const vibG = audioCtx.createGain();
          const bp = audioCtx.createBiquadFilter();
          const g = audioCtx.createGain();

          o.type = 'sawtooth';
          o.frequency.setValueAtTime(2350, t);
          o.frequency.exponentialRampToValueAtTime(3200, t + 0.14);
          o.frequency.exponentialRampToValueAtTime(1850, t + dur);

          vib.frequency.setValueAtTime(34, t);
          vibG.gain.setValueAtTime(75, t);
          vib.connect(vibG); vibG.connect(o.frequency);

          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(2600, t);
          bp.Q.value = 3.2;

          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.085, t + 0.06);
          g.gain.exponentialRampToValueAtTime(0.045, t + 0.4);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

          o.connect(bp); bp.connect(g); g.connect(audioCtx.destination);
          o.start(t); vib.start(t);
          o.stop(t + dur + 0.03); vib.stop(t + dur + 0.03);
        } else if (kind === 'griffin') {
          // Mythic hybrid: eagle shriek layered with deep lion chest rumble
          sfxAnimalCall('eagle');
          const dur = 0.85;
          const o = audioCtx.createOscillator();
          const lp = audioCtx.createBiquadFilter();
          const g = audioCtx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(165, t + 0.06);
          o.frequency.exponentialRampToValueAtTime(72, t + dur);
          lp.type = 'lowpass'; lp.frequency.value = 380;
          g.gain.setValueAtTime(0.0001, t + 0.06);
          g.gain.linearRampToValueAtTime(0.11, t + 0.18);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          o.connect(lp); lp.connect(g); g.connect(audioCtx.destination);
          o.start(t + 0.06); o.stop(t + dur + 0.03);
        } else if (kind === 'drake') {
          // Volcanic drake rasp + fiery flame whoosh
          const dur = 0.95;
          const n = audioCtx.createBufferSource();
          n.buffer = createNoiseBuffer(dur);
          const bp = audioCtx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(340, t);
          bp.frequency.exponentialRampToValueAtTime(1350, t + 0.34);
          bp.frequency.exponentialRampToValueAtTime(260, t + dur);
          bp.Q.value = 1.4;
          const ng = audioCtx.createGain();
          ng.gain.setValueAtTime(0.0001, t);
          ng.gain.linearRampToValueAtTime(0.13, t + 0.18);
          ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          n.connect(bp); bp.connect(ng); ng.connect(audioCtx.destination);
          n.start(t);

          const o = audioCtx.createOscillator();
          const og = audioCtx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(128, t);
          o.frequency.exponentialRampToValueAtTime(62, t + 0.65);
          og.gain.setValueAtTime(0.0001, t);
          og.gain.linearRampToValueAtTime(0.075, t + 0.09);
          og.gain.exponentialRampToValueAtTime(0.0001, t + 0.68);
          o.connect(og); og.connect(audioCtx.destination);
          o.start(t); o.stop(t + 0.7);
        } else if (kind === 'bat') {
          // Triple staccato cave bat squeaks
          [0, 0.13, 0.27].forEach((offset, idx) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'sine';
            const base = 3100 + idx * 320;
            o.frequency.setValueAtTime(base, t + offset);
            o.frequency.exponentialRampToValueAtTime(base * 1.38, t + offset + 0.035);
            o.frequency.exponentialRampToValueAtTime(base * 0.78, t + offset + 0.08);
            g.gain.setValueAtTime(0.0001, t + offset);
            g.gain.linearRampToValueAtTime(0.045, t + offset + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.085);
            o.connect(g); g.connect(audioCtx.destination);
            o.start(t + offset); o.stop(t + offset + 0.09);
          });
        } else if (kind === 'fish') {
          // Gentle underwater reef bubble bloops
          [0, 0.14, 0.25].forEach((offset, idx) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'sine';
            const f0 = 280 + idx * 95;
            o.frequency.setValueAtTime(f0, t + offset);
            o.frequency.exponentialRampToValueAtTime(f0 * 2.15, t + offset + 0.09);
            g.gain.setValueAtTime(0.0001, t + offset);
            g.gain.linearRampToValueAtTime(0.055, t + offset + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.1);
            o.connect(g); g.connect(audioCtx.destination);
            o.start(t + offset); o.stop(t + offset + 0.11);
          });
        } else if (kind === 'guard') {
          // Metallic bronze armor / shield clank
          [780, 1210].forEach((freq, idx) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = idx === 0 ? 'triangle' : 'sine';
            o.frequency.setValueAtTime(freq, t);
            o.frequency.exponentialRampToValueAtTime(freq * 0.92, t + 0.18);
            g.gain.setValueAtTime(0.05 / (idx + 1), t);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
            o.connect(g); g.connect(audioCtx.destination);
            o.start(t); o.stop(t + 0.24);
          });
        } else if (kind === 'bird') {
          // Crisp 2-note wild bird chirp
          [0, 0.16].forEach((offset, idx) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(idx === 0 ? 1950 : 2350, t + offset);
            o.frequency.exponentialRampToValueAtTime(idx === 0 ? 2750 : 1800, t + offset + 0.11);
            g.gain.setValueAtTime(0.0001, t + offset);
            g.gain.linearRampToValueAtTime(0.045, t + offset + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.12);
            o.connect(g); g.connect(audioCtx.destination);
            o.start(t + offset); o.stop(t + offset + 0.13);
          });
        } else if (kind === 'fly') {
          // Subtle short insect buzz
          const o = audioCtx.createOscillator();
          const bp = audioCtx.createBiquadFilter();
          const g = audioCtx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(195, t);
          o.frequency.linearRampToValueAtTime(225, t + 0.14);
          o.frequency.linearRampToValueAtTime(185, t + 0.26);
          bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = 2;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.032, t + 0.05);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
          o.connect(bp); bp.connect(g); g.connect(audioCtx.destination);
          o.start(t); o.stop(t + 0.3);
        }
      } catch (e) {}
    }

    function stopAmbientAnimalSounds() {
      if (animalSoundTimer) {
        clearTimeout(animalSoundTimer);
        animalSoundTimer = null;
      }
    }

    function startAmbientAnimalSounds() {
      stopAmbientAnimalSounds();
      const scheduleNext = (isFirst) => {
        const delay = isFirst
          ? (2400 + Math.random() * 2600)
          : (5200 + Math.random() * 5800);
        animalSoundTimer = setTimeout(() => {
          animalSoundTimer = null;
          const gameScr = document.getElementById('screen-game');
          if (gameScr && gameScr.classList.contains('hidden')) return;
          if (typeof creatureEntities === 'undefined' || !creatureEntities.length) return;
          if (typeof creaturesPaused !== 'undefined' && creaturesPaused) return;
          if (typeof fleeAllCreatures !== 'undefined' && fleeAllCreatures) return;
          if (!muted) {
            // Favor larger, iconic creatures slightly over tiny flies
            const heroKinds = new Set(['lion', 'bear', 'eagle', 'griffin', 'drake']);
            const heroes = creatureEntities.filter(c => heroKinds.has(c.kind));
            const pool = (heroes.length && Math.random() < 0.72) ? heroes : creatureEntities;
            const chosen = pool[Math.floor(Math.random() * pool.length)];
            if (chosen && chosen.kind) sfxAnimalCall(chosen.kind);
          }
          scheduleNext(false);
        }, delay);
      };
      scheduleNext(true);
    }

