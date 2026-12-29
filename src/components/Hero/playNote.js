// A short, soft mallet sound for each letter of the name. Placeholder: to use
// recorded sounds instead, only this file needs to change.

// Pentatonic, so any order of clicks sounds fine together.
const SCALE = [0, 2, 4, 7, 9];
const BASE = 261.63; // middle C
const VOLUME = 0.2;

export const noteFor = (index) => {
  const semitones = SCALE[index % SCALE.length] + 12 * Math.floor(index / SCALE.length);
  return BASE * 2 ** (semitones / 12);
};

let context;

export default function playNote(index) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  // Browsers only allow sound after a click, so it is set up on the first one.
  context = context || new AudioContext();
  if (context.state === 'suspended') context.resume();

  const now = context.currentTime;
  const pitch = noteFor(index);

  // The note itself, plus a quick high tap at the start.
  [
    { type: 'triangle', frequency: pitch, volume: VOLUME, length: 0.5 },
    { type: 'sine', frequency: pitch * 4, volume: VOLUME * 0.3, length: 0.09 }
  ].forEach(({ type, frequency, volume, length }) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + length + 0.02);
  });
}
