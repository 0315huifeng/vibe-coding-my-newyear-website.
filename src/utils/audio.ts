/**
 * 除夜之鐘（Joya-no-Kane）Web Audio API 合成器
 * 模擬日本寺廟梵鐘的低沉泛音與餘韻，預設關閉，無外部音檔依賴。
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtor();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {
      // 忽略瀏覽器自動播放限制錯誤
    });
  }
  return sharedCtx;
}

export function playJoyaBell(volume = 0.24): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 總音量包絡
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(volume, now + 0.025);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 6.5);
    master.connect(ctx.destination);

    // 梵鐘泛音（基頻＋微幅拍頻營造古銅鐘餘震）
    const partials: Array<{ freq: number; amp: number; decay: number }> = [
      { freq: 110.0, amp: 0.9, decay: 6.2 },
      { freq: 111.1, amp: 0.52, decay: 5.8 },
      { freq: 220.4, amp: 0.34, decay: 4.5 },
      { freq: 306.8, amp: 0.22, decay: 3.3 },
      { freq: 441.5, amp: 0.14, decay: 2.6 },
      { freq: 589.2, amp: 0.08, decay: 1.7 },
    ];

    partials.forEach(({ freq, amp, decay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + decay + 0.1);
    });

    // 撞木敲擊的短促低頻悶響
    const bufferSize = Math.floor(ctx.sampleRate * 0.08);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);

    const strikeGain = ctx.createGain();
    strikeGain.gain.setValueAtTime(0.28, now);
    strikeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    noise.connect(filter);
    filter.connect(strikeGain);
    strikeGain.connect(ctx.destination);
    noise.start(now);
  } catch {
    // 靜默失敗，不干擾地圖互動
  }
}

/** 搖動木籤筒的清脆木棍碰撞聲 */
export function playWoodRattle(volume = 0.14): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const clicks = [0, 0.06, 0.11, 0.18];
    clicks.forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const baseFreq = 680 + idx * 95 + Math.random() * 80;
      osc.frequency.setValueAtTime(baseFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(290, now + offset + 0.045);

      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.linearRampToValueAtTime(volume, now + offset + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.055);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.06);
    });
  } catch {
    // 靜默失敗
  }
}

/** 神社神鈴（鈴緒）清響 */
export function playShrineBell(volume = 0.16): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [1180, 1765, 2490];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(volume / (idx + 1.2), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85 - idx * 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
    });
  } catch {
    // 靜默失敗
  }
}
