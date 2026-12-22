class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private sfxEnabled = true;
  private musicEnabled = false;
  private musicTimer: number | null = null;
  private noteIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Master compressor + gain keeps multi-layered crowd cheers punchy and loud without clipping
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.18, this.ctx.currentTime);

      const master = this.ctx.createGain();
      master.gain.setValueAtTime(1.15, this.ctx.currentTime);

      compressor.connect(master);
      master.connect(this.ctx.destination);
      this.masterGain = compressor as unknown as GainNode;
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getOutputNode(ctx: AudioContext): AudioNode {
    return this.masterGain ?? ctx.destination;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    // Shared 2.5s pink-ish noise buffer sounds far warmer and more vocal than harsh white noise
    const length = Math.floor(ctx.sampleRate * 2.5);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.18) * 1.9));
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  /**
   * Unlocks Web Audio on first user interaction so timeout audio also plays reliably.
   */
  public unlock() {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startBackgroundLoop();
    } else {
      this.stopBackgroundLoop();
    }
  }

  public isSfxEnabled() {
    return this.sfxEnabled;
  }

  public isMusicEnabled() {
    return this.musicEnabled;
  }

  private runWithReadyContext(callback: (ctx: AudioContext, baseTime: number) => void) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'running') {
      callback(ctx, ctx.currentTime);
      return;
    }

    // Wait briefly if AudioContext is resuming from suspended so early notes are never clipped
    ctx.resume()
      .then(() => {
        if (this.sfxEnabled) {
          callback(ctx, ctx.currentTime + 0.01);
        }
      })
      .catch(() => {});
  }

  private scheduleTone(
    ctx: AudioContext,
    baseTime: number,
    freq: number,
    duration: number,
    type: OscillatorType,
    gainPeak: number,
    delay = 0,
  ) {
    const now = baseTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private scheduleNoiseBurst(
    ctx: AudioContext,
    baseTime: number,
    duration: number,
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    q: number,
    gainPeak: number,
    delay = 0,
    attack = 0.02,
  ) {
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    const maxOffset = Math.max(0, src.buffer.duration - duration - 0.05);
    const offset = Math.random() * maxOffset;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.value = q;
    const now = baseTime + delay;
    filter.frequency.setValueAtTime(Math.max(80, freqStart), now);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), now + duration);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + Math.min(attack, duration * 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    src.start(now, offset, duration + 0.04);
    src.stop(now + duration + 0.05);
  }

  private scheduleFormantVoice(
    ctx: AudioContext,
    baseTime: number,
    freqStart: number,
    freqEnd: number,
    formantHz: number,
    duration: number,
    type: OscillatorType,
    gainPeak: number,
    delay = 0,
    vibratoHz = 5.5,
  ) {
    const now = baseTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(65, freqEnd), now + duration);

    if (vibratoHz > 0) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(vibratoHz, now);
      lfoGain.gain.setValueAtTime(freqStart * 0.032, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);
      lfo.stop(now + duration + 0.04);
    }

    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(formantHz, now);
    formant.Q.value = 3.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(formant);
    formant.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private scheduleApplauseWave(
    ctx: AudioContext,
    baseTime: number,
    startDelay: number,
    spanSeconds: number,
    clapCount: number,
    peakGain: number,
  ) {
    for (let i = 0; i < clapCount; i++) {
      const progress = i / Math.max(1, clapCount - 1);
      const jitter = (Math.random() - 0.5) * 0.055;
      const delay = Math.max(0, startDelay + progress * spanSeconds + jitter);
      const fadeEnvelope = progress < 0.7 ? 1 : 1 - (progress - 0.7) / 0.35;
      const amp = peakGain * (0.65 + Math.random() * 0.5) * Math.max(0.25, fadeEnvelope);
      const centerFreq = 1250 + Math.random() * 1450;
      const dur = 0.055 + Math.random() * 0.045;
      this.scheduleNoiseBurst(ctx, baseTime, dur, 'bandpass', centerFreq, centerFreq * 0.82, 1.3, amp, delay, 0.003);
    }
  }

  private scheduleCrowdCheerRoar(
    ctx: AudioContext,
    baseTime: number,
    duration: number,
    gainScale = 1,
    delay = 0.03,
  ) {
    // Multi-band crowd roar mimicking excited voices cheering together ("Horeee! Yaaay!")
    this.scheduleNoiseBurst(ctx, baseTime, duration, 'bandpass', 580, 1180, 0.75, 0.28 * gainScale, delay, 0.14);
    this.scheduleNoiseBurst(ctx, baseTime, duration * 0.92, 'bandpass', 1150, 2150, 1.0, 0.22 * gainScale, delay + 0.06, 0.18);
    this.scheduleNoiseBurst(ctx, baseTime, duration * 0.78, 'bandpass', 2100, 2850, 1.1, 0.14 * gainScale, delay + 0.1, 0.16);

    // Joyful vowel-shaped upward crowd shouts ("Yaaay!" / "Horee!")
    const shouts = [
      { start: 390, end: 720, formant: 860, d: 0.04, amp: 0.22 },
      { start: 465, end: 880, formant: 1120, d: 0.11, amp: 0.2 },
      { start: 540, end: 1020, formant: 1320, d: 0.19, amp: 0.18 },
      { start: 340, end: 640, formant: 760, d: 0.16, amp: 0.19 },
    ];
    for (const s of shouts) {
      this.scheduleFormantVoice(
        ctx,
        baseTime,
        s.start,
        s.end,
        s.formant,
        Math.min(duration * 0.72, 0.85),
        'sawtooth',
        s.amp * gainScale,
        delay + s.d,
        6.2,
      );
    }
  }

  private scheduleTeasingCrowd(
    ctx: AudioContext,
    baseTime: number,
    duration: number,
    gainScale = 1,
    delay = 0.05,
  ) {
    // Low crowd "Yaaah / Booo!" teasing roar
    this.scheduleNoiseBurst(ctx, baseTime, duration, 'bandpass', 720, 320, 0.9, 0.26 * gainScale, delay, 0.14);
    this.scheduleNoiseBurst(ctx, baseTime, duration * 0.88, 'bandpass', 480, 240, 1.2, 0.22 * gainScale, delay + 0.12, 0.18);

    // Layered mocking crowd "Boo / Yaaah" formant voices
    const boos = [
      { start: 320, end: 195, formant: 430, d: 0.06, amp: 0.24 },
      { start: 270, end: 168, formant: 380, d: 0.14, amp: 0.25 },
      { start: 365, end: 225, formant: 520, d: 0.22, amp: 0.21 },
      { start: 235, end: 150, formant: 340, d: 0.28, amp: 0.19 },
    ];
    for (const b of boos) {
      this.scheduleFormantVoice(
        ctx,
        baseTime,
        b.start,
        b.end,
        b.formant,
        Math.min(duration * 0.85, 1.15),
        'sawtooth',
        b.amp * gainScale,
        delay + b.d,
        4.6,
      );
    }

    // Playful kid-friendly teasing giggle/chuckle ripples ("Ha-ha-ha! / Hi-hi!")
    const laughs = [
      { f: 520, d: 0.36 },
      { f: 465, d: 0.49 },
      { f: 560, d: 0.62 },
      { f: 430, d: 0.76 },
      { f: 495, d: 0.9 },
    ];
    laughs.forEach((l, idx) => {
      if (l.d + 0.1 < duration + 0.35) {
        this.scheduleFormantVoice(
          ctx,
          baseTime,
          l.f,
          l.f * 0.78,
          idx % 2 === 0 ? 1150 : 920,
          0.11,
          'sawtooth',
          0.18 * gainScale,
          delay + l.d,
          0,
        );
      }
    });
  }

  /**
   * Jawaban huruf benar: denting ceria + sorak riuh & tepuk tangan singkat langsung terdengar!
   */
  public playCorrectLetter() {
    this.runWithReadyContext((ctx, now) => {
      const jitter = 0.97 + Math.random() * 0.06;
      this.scheduleTone(ctx, now, 523.25 * jitter, 0.14, 'triangle', 0.28, 0);
      this.scheduleTone(ctx, now, 659.25 * jitter, 0.16, 'triangle', 0.26, 0.06);
      this.scheduleTone(ctx, now, 783.99 * jitter, 0.24, 'triangle', 0.24, 0.12);

      // Lively mini crowd cheer + clapping burst on every correct letter
      this.scheduleCrowdCheerRoar(ctx, now, 0.9, 0.68, 0.04);
      this.scheduleApplauseWave(ctx, now, 0.05, 0.85, 14, 0.28);
    });
  }

  /**
   * Jawaban huruf salah: bunyi "tet-tot!" + suara riuh meledek ramah anak!
   */
  public playWrongLetter() {
    this.runWithReadyContext((ctx, now) => {
      // Punchy game-show "tet-tot!" buzzer
      this.scheduleTone(ctx, now, 220, 0.16, 'sawtooth', 0.16, 0);
      this.scheduleTone(ctx, now, 172, 0.28, 'sawtooth', 0.18, 0.13);

      // Short teasing crowd "yaaah / ha-ha!" burst
      this.scheduleTeasingCrowd(ctx, now, 0.95, 0.72, 0.06);
    });
  }

  public playHint() {
    this.runWithReadyContext((ctx, now) => {
      this.scheduleTone(ctx, now, 587.33, 0.12, 'sine', 0.18, 0);
      this.scheduleTone(ctx, now, 880, 0.22, 'triangle', 0.18, 0.07);
    });
  }

  /**
   * Jawaban kata benar / menang: fanfare meriah + sorak riuh kemenangan penuh + tepuk tangan ramai!
   */
  public playVictory() {
    this.runWithReadyContext((ctx, now) => {
      // Bright triumphant brass-like fanfare arpeggio
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, idx) => {
        this.scheduleTone(ctx, now, n, 0.38, 'triangle', 0.26, idx * 0.07);
        this.scheduleTone(ctx, now, n * 0.5, 0.32, 'sawtooth', 0.06, idx * 0.07);
      });

      // Full joyous victory chord swell
      this.scheduleTone(ctx, now, 523.25, 0.95, 'triangle', 0.18, 0.36);
      this.scheduleTone(ctx, now, 659.25, 0.95, 'triangle', 0.18, 0.36);
      this.scheduleTone(ctx, now, 783.99, 0.95, 'triangle', 0.18, 0.36);
      this.scheduleTone(ctx, now, 1046.5, 1.1, 'sine', 0.22, 0.36);

      // Full stadium-style crowd cheering roar + dense clapping wave
      this.scheduleCrowdCheerRoar(ctx, now, 2.25, 1.1, 0.04);
      this.scheduleApplauseWave(ctx, now, 0.06, 2.15, 32, 0.36);
    });
  }

  /**
   * Jawaban salah habis / waktu habis: efek "tet-tooot!" + "wah-wah-wah" + suara riuh meledek penonton!
   */
  public playDefeat() {
    this.runWithReadyContext((ctx, now) => {
      // Alarm buzzer hit for wrong/timeout
      this.scheduleTone(ctx, now, 196, 0.2, 'sawtooth', 0.18, 0);
      this.scheduleTone(ctx, now, 146.83, 0.42, 'sawtooth', 0.2, 0.16);

      // Playful descending cartoon "sad trombone / wah-wah-wah-waaaah"
      this.scheduleFormantVoice(ctx, now, 392.0, 368.0, 740, 0.28, 'sawtooth', 0.24, 0.04, 5.2);
      this.scheduleFormantVoice(ctx, now, 369.99, 344.0, 700, 0.28, 'sawtooth', 0.24, 0.32, 5.2);
      this.scheduleFormantVoice(ctx, now, 349.23, 326.0, 660, 0.28, 'sawtooth', 0.25, 0.6, 5.2);
      this.scheduleFormantVoice(ctx, now, 329.63, 212.0, 560, 0.9, 'sawtooth', 0.28, 0.88, 7.6);

      // Loud layered mocking crowd ("booo / yaaah" + teasing chuckles)
      this.scheduleTeasingCrowd(ctx, now, 2.05, 1.12, 0.12);
      // Tail playful "ha-ha!" mocking pips
      this.scheduleTone(ctx, now, 493.88, 0.1, 'triangle', 0.16, 1.55);
      this.scheduleTone(ctx, now, 392.0, 0.14, 'triangle', 0.16, 1.67);
    });
  }

  private startBackgroundLoop() {
    if (this.musicTimer !== null || typeof window === 'undefined') return;
    const pentatonic = [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];
    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const freq = pentatonic[this.noteIndex % pentatonic.length];
      this.noteIndex++;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(now);
      osc.stop(now + 0.52);
    }, 550);
  }

  public stopBackgroundLoop() {
    if (this.musicTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
