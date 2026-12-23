// Distinct, natural Web Audio API soundscapes for each weather mode.
// - Snow: Pure crystal winter celesta / music-box bells (NO wind hiss!).
// - Sun: Bright, cheerful outdoor morning birdsong chorus + warm gentle chord shimmer (NO hiss!).
// - Rain: Cozy steady rainfall + natural distant rolling thunder rumbles.
// - Tornado: Dramatic, roaring 3D cyclone wind + deep vortex rumble + howling gusts.

class WeatherSoundEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.stopCurrent = null
    this.activeMode = null
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()

      // Soft compressor/limiter so sounds stay loud, full, and distortion-free
      const compressor = this.ctx.createDynamicsCompressor()
      compressor.threshold.value = -10
      compressor.knee.value = 18
      compressor.ratio.value = 6
      compressor.attack.value = 0.01
      compressor.release.value = 0.2

      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0.85

      this.masterGain.connect(compressor)
      compressor.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  createNoiseBuffer(ctx, type = 'pink', seconds = 4) {
    const bufferSize = ctx.sampleRate * seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    if (type === 'brown') {
      let lastOut = 0
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1
        data[i] = (lastOut + 0.02 * white) / 1.02
        lastOut = data[i]
        data[i] *= 3.5
      }
    } else if (type === 'white') {
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.5
      }
    } else {
      let b0 = 0
      let b1 = 0
      let b2 = 0
      let b3 = 0
      let b4 = 0
      let b5 = 0
      let b6 = 0
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1
        b0 = 0.99886 * b0 + white * 0.0555179
        b1 = 0.99332 * b1 + white * 0.0750759
        b2 = 0.969 * b2 + white * 0.153852
        b3 = 0.8665 * b3 + white * 0.3104856
        b4 = 0.55 * b4 + white * 0.5329522
        b5 = -0.7616 * b5 - white * 0.016898
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.065
        b6 = white * 0.115926
      }
    }

    return buffer
  }

  // ❄ SNOW: Pure magical winter crystal celesta / music-box bells (NO hiss!)
  startSnow(ctx, out) {
    // Gentle C-major / A-minor sparkling winter pentatonic melody notes
    const bellNotes = [
      1046.5, // C6
      1174.66, // D6
      1318.51, // E6
      1567.98, // G6
      1760.0, // A6
      2093.0, // C7
      2349.32, // D7
    ]
    const bassNotes = [261.63, 329.63, 392.0, 220.0] // C4, E4, G4, A3

    let step = 0
    const playCrystalNote = () => {
      if (!this.ctx || this.ctx.state !== 'running') return
      const now = ctx.currentTime

      // Sparkling bell tone + glassy overtone
      const freq = bellNotes[Math.floor(Math.random() * bellNotes.length)]
      const osc = ctx.createOscillator()
      const overtone = ctx.createOscillator()
      const gain = ctx.createGain()
      const overGain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)

      overtone.type = 'triangle'
      overtone.frequency.setValueAtTime(freq * 2, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.025)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1)

      overGain.gain.setValueAtTime(0.0001, now)
      overGain.gain.exponentialRampToValueAtTime(0.04, now + 0.015)
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8)

      osc.connect(gain)
      overtone.connect(overGain)
      gain.connect(out)
      overGain.connect(out)

      osc.start(now)
      overtone.start(now)
      osc.stop(now + 2.15)
      overtone.stop(now + 0.85)

      // Soft warm music-box chord pulse every 4 notes
      if (step % 4 === 0) {
        const bassFreq = bassNotes[(step / 4) % bassNotes.length]
        const bass = ctx.createOscillator()
        const bassGain = ctx.createGain()
        bass.type = 'sine'
        bass.frequency.setValueAtTime(bassFreq, now)
        bassGain.gain.setValueAtTime(0.0001, now)
        bassGain.gain.exponentialRampToValueAtTime(0.11, now + 0.08)
        bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8)
        bass.connect(bassGain)
        bassGain.connect(out)
        bass.start(now)
        bass.stop(now + 2.9)
      }
      step += 1
    }

    playCrystalNote()
    const timer = window.setInterval(playCrystalNote, 680)

    return () => {
      window.clearInterval(timer)
    }
  }

  // ☀ SUN: Cheerful, clear sunny birdsong chorus + subtle warm sunny hum (NO wind hiss!)
  startSun(ctx, out) {
    // Very soft warm golden morning chord pad (F major 7, airy & peaceful)
    const chordFreqs = [349.23, 440.0, 523.25] // F4, A4, C5
    const padOscs = chordFreqs.map((f) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = f
      gain.gain.value = 0.025
      osc.connect(gain)
      gain.connect(out)
      osc.start()
      return { osc, gain }
    })

    // Play realistic multi-species birdsong phrases
    const playRobin = (now) => {
      const notes = [2100, 2650, 2380, 2920]
      notes.forEach((base, i) => {
        const t = now + i * 0.14
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(base, t)
        osc.frequency.exponentialRampToValueAtTime(base * 1.24, t + 0.06)
        osc.frequency.exponentialRampToValueAtTime(base * 0.96, t + 0.12)
        gain.gain.setValueAtTime(0.0001, t)
        gain.gain.exponentialRampToValueAtTime(0.18, t + 0.025)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13)
        osc.connect(gain)
        gain.connect(out)
        osc.start(t)
        osc.stop(t + 0.14)
      })
    }

    const playCuckoo = (now) => {
      const pair = [
        { f: 680, t: now, d: 0.18 },
        { f: 540, t: now + 0.24, d: 0.26 },
      ]
      pair.forEach(({ f, t, d }) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(f, t)
        osc.frequency.exponentialRampToValueAtTime(f * 0.96, t + d)
        gain.gain.setValueAtTime(0.0001, t)
        gain.gain.exponentialRampToValueAtTime(0.16, t + 0.03)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + d)
        osc.connect(gain)
        gain.connect(out)
        osc.start(t)
        osc.stop(t + d + 0.02)
      })
    }

    const playSparrow = (now) => {
      const base = 3000 + Math.random() * 800
      for (let i = 0; i < 3; i++) {
        const t = now + i * 0.095
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(base, t)
        osc.frequency.exponentialRampToValueAtTime(base * 1.32, t + 0.04)
        osc.frequency.exponentialRampToValueAtTime(base * 0.95, t + 0.08)
        gain.gain.setValueAtTime(0.0001, t)
        gain.gain.exponentialRampToValueAtTime(0.14, t + 0.015)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.085)
        osc.connect(gain)
        gain.connect(out)
        osc.start(t)
        osc.stop(t + 0.09)
      }
    }

    const birds = [playRobin, playSparrow, playCuckoo]
    let birdIndex = 0
    const sing = () => {
      if (!this.ctx || this.ctx.state !== 'running') return
      birds[birdIndex % birds.length](ctx.currentTime)
      birdIndex += 1
    }

    sing()
    const birdTimer = window.setInterval(sing, 1450)

    return () => {
      window.clearInterval(birdTimer)
      padOscs.forEach(({ osc, gain }) => {
        try {
          osc.stop()
        } catch {
          // already stopped
        }
        osc.disconnect()
        gain.disconnect()
      })
    }
  }

  // 🌧 RAIN: Loud cozy steady rainfall + rolling thunder booms!
  startRain(ctx, out) {
    const body = ctx.createBufferSource()
    body.buffer = this.createNoiseBuffer(ctx, 'pink', 4)
    body.loop = true

    const bodyHP = ctx.createBiquadFilter()
    bodyHP.type = 'highpass'
    bodyHP.frequency.value = 350

    const bodyLP = ctx.createBiquadFilter()
    bodyLP.type = 'lowpass'
    bodyLP.frequency.value = 3800

    const bodyGain = ctx.createGain()
    bodyGain.gain.value = 0.95

    body.connect(bodyHP)
    bodyHP.connect(bodyLP)
    bodyLP.connect(bodyGain)
    bodyGain.connect(out)

    const hiss = ctx.createBufferSource()
    hiss.buffer = this.createNoiseBuffer(ctx, 'white', 3)
    hiss.loop = true

    const hissFilter = ctx.createBiquadFilter()
    hissFilter.type = 'bandpass'
    hissFilter.frequency.value = 4600
    hissFilter.Q.value = 0.7

    const hissGain = ctx.createGain()
    hissGain.gain.value = 0.14

    hiss.connect(hissFilter)
    hissFilter.connect(hissGain)
    hissGain.connect(out)

    body.start()
    hiss.start()

    // Realistic distant rolling thunder clap every ~6.5s
    const playThunder = () => {
      if (!this.ctx || this.ctx.state !== 'running') return
      const now = ctx.currentTime
      const thunder = ctx.createBufferSource()
      thunder.buffer = this.createNoiseBuffer(ctx, 'brown', 4)

      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.setValueAtTime(240, now)
      lp.frequency.exponentialRampToValueAtTime(65, now + 3.2)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.001, now)
      gain.gain.exponentialRampToValueAtTime(1.1, now + 0.12)
      gain.gain.exponentialRampToValueAtTime(0.45, now + 0.9)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 3.4)

      thunder.connect(lp)
      lp.connect(gain)
      gain.connect(out)

      thunder.start(now)
      thunder.stop(now + 3.5)
    }

    const firstThunder = window.setTimeout(playThunder, 800)
    const thunderTimer = window.setInterval(playThunder, 6500)

    return () => {
      window.clearTimeout(firstThunder)
      window.clearInterval(thunderTimer)
      try {
        body.stop()
        hiss.stop()
      } catch {
        // already stopped
      }
      body.disconnect()
      hiss.disconnect()
      bodyHP.disconnect()
      bodyLP.disconnect()
      bodyGain.disconnect()
      hissFilter.disconnect()
      hissGain.disconnect()
    }
  }

  // 🌪 TORNADO: Dramatic roaring cyclone wind + deep vortex rumble + howling gusts
  startTornado(ctx, out) {
    const rumble = ctx.createBufferSource()
    rumble.buffer = this.createNoiseBuffer(ctx, 'brown', 4)
    rumble.loop = true

    const rumbleLP = ctx.createBiquadFilter()
    rumbleLP.type = 'lowpass'
    rumbleLP.frequency.value = 180
    rumbleLP.Q.value = 1.5

    const rumbleLfo = ctx.createOscillator()
    const rumbleLfoGain = ctx.createGain()
    rumbleLfo.type = 'sine'
    rumbleLfo.frequency.value = 0.25
    rumbleLfoGain.gain.value = 75
    rumbleLfo.connect(rumbleLfoGain)
    rumbleLfoGain.connect(rumbleLP.frequency)

    const rumbleGain = ctx.createGain()
    rumbleGain.gain.value = 1.15

    rumble.connect(rumbleLP)
    rumbleLP.connect(rumbleGain)
    rumbleGain.connect(out)

    const howl = ctx.createBufferSource()
    howl.buffer = this.createNoiseBuffer(ctx, 'pink', 4)
    howl.loop = true

    const howlBP = ctx.createBiquadFilter()
    howlBP.type = 'bandpass'
    howlBP.frequency.value = 540
    howlBP.Q.value = 4.2

    const howlLfo = ctx.createOscillator()
    const howlLfoGain = ctx.createGain()
    howlLfo.type = 'sine'
    howlLfo.frequency.value = 0.38
    howlLfoGain.gain.value = 340
    howlLfo.connect(howlLfoGain)
    howlLfoGain.connect(howlBP.frequency)

    const howlGain = ctx.createGain()
    howlGain.gain.value = 0.95

    howl.connect(howlBP)
    howlBP.connect(howlGain)
    howlGain.connect(out)

    const whistle = ctx.createBufferSource()
    whistle.buffer = this.createNoiseBuffer(ctx, 'pink', 4)
    whistle.loop = true

    const whistleBP = ctx.createBiquadFilter()
    whistleBP.type = 'bandpass'
    whistleBP.frequency.value = 1280
    whistleBP.Q.value = 6.5

    const whistleLfo = ctx.createOscillator()
    const whistleLfoGain = ctx.createGain()
    whistleLfo.type = 'sine'
    whistleLfo.frequency.value = 0.62
    whistleLfoGain.gain.value = 520
    whistleLfo.connect(whistleLfoGain)
    whistleLfoGain.connect(whistleBP.frequency)

    const whistleGain = ctx.createGain()
    whistleGain.gain.value = 0.45

    whistle.connect(whistleBP)
    whistleBP.connect(whistleGain)
    whistleGain.connect(out)

    rumble.start()
    howl.start()
    whistle.start()
    rumbleLfo.start()
    howlLfo.start()
    whistleLfo.start()

    return () => {
      try {
        rumble.stop()
        howl.stop()
        whistle.stop()
        rumbleLfo.stop()
        howlLfo.stop()
        whistleLfo.stop()
      } catch {
        // already stopped
      }
      rumble.disconnect()
      howl.disconnect()
      whistle.disconnect()
      rumbleLfo.disconnect()
      rumbleLfoGain.disconnect()
      howlLfo.disconnect()
      howlLfoGain.disconnect()
      whistleLfo.disconnect()
      whistleLfoGain.disconnect()
      rumbleLP.disconnect()
      howlBP.disconnect()
      whistleBP.disconnect()
      rumbleGain.disconnect()
      howlGain.disconnect()
      whistleGain.disconnect()
    }
  }

  play(mode) {
    if (this.activeMode === mode && this.stopCurrent) return
    this.stop()
    const ctx = this.ensureContext()
    if (!ctx || !this.masterGain) return

    this.activeMode = mode
    if (mode === 'snow') {
      this.stopCurrent = this.startSnow(ctx, this.masterGain)
    } else if (mode === 'rain') {
      this.stopCurrent = this.startRain(ctx, this.masterGain)
    } else if (mode === 'sun') {
      this.stopCurrent = this.startSun(ctx, this.masterGain)
    } else if (mode === 'tornado') {
      this.stopCurrent = this.startTornado(ctx, this.masterGain)
    }
  }

  stop() {
    if (this.stopCurrent) {
      this.stopCurrent()
      this.stopCurrent = null
    }
    this.activeMode = null
  }
}

export const weatherSound = new WeatherSoundEngine()
