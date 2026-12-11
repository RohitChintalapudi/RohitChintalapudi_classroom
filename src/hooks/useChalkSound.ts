import { useCallback, useRef, useState } from 'react';

const SOUND_STORAGE_KEY = 'classroom_chalk_sound';

export function useChalkSound() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastSoundTimeRef = useRef<number>(0);

  const getAudioContext = useCallback((): AudioContext | null => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const triggerBurst = useCallback(
    (ctx: AudioContext, startOffset: number, duration = 0.04, volume = 0.14) => {
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.12 * (1 - i / bufferSize);
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2600 + Math.random() * 800;
      filter.Q.value = 1.8;

      const gain = ctx.createGain();
      gain.gain.value = volume;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start(ctx.currentTime + startOffset);
    },
    []
  );

  const playChalkStroke = useCallback(() => {
    if (!soundEnabled) return;
    const now = performance.now();
    if (now - lastSoundTimeRef.current < 45) return;
    lastSoundTimeRef.current = now;

    const ctx = getAudioContext();
    if (!ctx) return;
    triggerBurst(ctx, 0, 0.04, 0.14);
  }, [soundEnabled, getAudioContext, triggerBurst]);

  const playChalkWriteSequence = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const offsets = [0.02, 0.14, 0.28, 0.44, 0.62, 0.82];
    for (const offset of offsets) {
      triggerBurst(ctx, offset, 0.055, 0.15);
    }
  }, [soundEnabled, getAudioContext, triggerBurst]);

  return { soundEnabled, toggleSound, playChalkStroke, playChalkWriteSequence };
}
