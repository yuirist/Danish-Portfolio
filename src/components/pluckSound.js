let context;
const playing = {};

// Karplus-Strong synthesis: start with a short burst of noise and keep
// averaging it with itself. The result sounds like a plucked string.
const pluckSound = (frequency) => {
  // Browsers only allow sound after a click, so this can't be created earlier.
  context = context || new AudioContext();
  const { sampleRate, currentTime, destination } = context;
  const period = Math.round(sampleRate / frequency);
  const buffer = context.createBuffer(1, sampleRate * 2, sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) {
    samples[i] = i <= period
      ? Math.random() * 2 - 1
      : 0.498 * (samples[i - period] + samples[i - period - 1]);
  }

  const source = context.createBufferSource();
  const tone = context.createBiquadFilter();
  const volume = context.createGain();
  source.buffer = buffer;
  tone.type = 'lowpass';
  tone.frequency.value = 2500;
  volume.gain.value = 0.2;
  // Fade out before the buffer ends, otherwise it stops with a click.
  volume.gain.setTargetAtTime(0, currentTime + 1, 0.25);
  source.connect(tone).connect(volume).connect(destination);

  // Plucking a string again stops the note it was still playing.
  if (playing[frequency]) playing[frequency].stop();
  playing[frequency] = source;
  source.start();
};

export default pluckSound;
