/** Two notes together, twice, 150 ms apart. Call it from a click, or the browser keeps it silent. */
export function hoot() {
  const audio = new AudioContext();
  const volume = audio.createGain();
  volume.gain.value = 0;
  volume.connect(audio.destination);
  for (const start of [0.02, 0.37]) {
    // Short slopes at both ends, or the speaker clicks.
    volume.gain.setTargetAtTime(0.06, audio.currentTime + start, 0.008);
    volume.gain.setTargetAtTime(0, audio.currentTime + start + 0.2, 0.012);
  }
  for (const frequency of [415, 523]) {
    const note = audio.createOscillator();
    note.type = 'sawtooth';
    note.frequency.value = frequency;
    note.connect(volume);
    note.start();
    note.stop(audio.currentTime + 0.7);
    note.onended = () => { if (audio.state !== 'closed') void audio.close(); };
  }
}
