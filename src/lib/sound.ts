type SoundName = 'tap' | 'correct' | 'wrong' | 'sticker';

interface Note {
  frequency: number;
  start: number;
  duration: number;
}

const sounds: Record<SoundName, Note[]> = {
  tap: [
    { frequency: 520, start: 0, duration: 0.06 },
    { frequency: 780, start: 0.06, duration: 0.09 },
  ],
  correct: [
    { frequency: 523, start: 0, duration: 0.09 },
    { frequency: 659, start: 0.09, duration: 0.09 },
    { frequency: 880, start: 0.18, duration: 0.18 },
  ],
  sticker: [
    { frequency: 523, start: 0, duration: 0.1 },
    { frequency: 659, start: 0.1, duration: 0.1 },
    { frequency: 784, start: 0.2, duration: 0.1 },
    { frequency: 1047, start: 0.3, duration: 0.3 },
  ],
  wrong: [
    { frequency: 240, start: 0, duration: 0.1 },
    { frequency: 170, start: 0.1, duration: 0.16 },
  ],
};

const VOLUME = 0.06;

let enabled = true;
let context: AudioContext | undefined;

export function setSoundEnabled(value: boolean) {
  enabled = value;
}

export function playSound(name: SoundName) {
  if (!enabled) return;
  try {
    context ??= new AudioContext();
    void context.resume();
    for (const note of sounds[name]) playNote(context, note);
  } catch {
    // Web Audio tidak tersedia: gim tetap jalan tanpa suara.
  }
}

function playNote(audio: AudioContext, { frequency, start, duration }: Note) {
  const from = audio.currentTime + start;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = 'square';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(VOLUME, from);
  gain.gain.exponentialRampToValueAtTime(0.0001, from + duration);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(from);
  oscillator.stop(from + duration);
}
