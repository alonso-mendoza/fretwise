/** @type {AudioContext|null} */
let context = null;

function getAudioContext() {
  const AudioContextClass = window.AudioContext;
  if (!AudioContextClass) return null;
  context ??= new AudioContextClass();
  if (context.state === "suspended") void context.resume();
  return context;
}

/** @param {number} frequency @param {number} [duration] @param {number} [delay] @param {number} [gain] */
export function playTone(frequency, duration = 0.3, delay = 0, gain = 0.1) {
  const audioContext = getAudioContext();
  if (!audioContext) return;
  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();
  const start = audioContext.currentTime + delay;
  oscillator.frequency.value = frequency;
  volume.gain.setValueAtTime(0.001, start);
  volume.gain.exponentialRampToValueAtTime(gain, start + 0.015);
  volume.gain.exponentialRampToValueAtTime(0.001, start + duration);
  oscillator.connect(volume).connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

/** @param {number} rootPitchClass @param {ReadonlyArray<number>} semitones @param {{ together?: boolean }} [options] */
export function playPitchClassSequence(rootPitchClass, semitones, options = {}) {
  semitones.forEach((offset, index) => {
    const frequency = 440 * 2 ** ((60 + rootPitchClass + offset - 69) / 12);
    playTone(frequency, options.together ? 0.8 : 0.28, options.together ? 0 : index * 0.3, options.together ? 0.07 : 0.1);
  });
}
