import test from 'node:test';
import assert from 'node:assert/strict';
import { soundEngine } from './audio';

test('soundEngine toggles sfx and music flags safely and never throws in Node SSR', () => {
  soundEngine.setSfxEnabled(true);
  assert.equal(soundEngine.isSfxEnabled(), true);

  // All playback triggers must no-op cleanly without window/AudioContext
  assert.doesNotThrow(() => {
    soundEngine.unlock();
    soundEngine.playCorrectLetter();
    soundEngine.playWrongLetter();
    soundEngine.playVictory();
    soundEngine.playDefeat();
    soundEngine.playHint();
  });

  soundEngine.setSfxEnabled(false);
  assert.equal(soundEngine.isSfxEnabled(), false);
  soundEngine.setSfxEnabled(true);

  soundEngine.setMusicEnabled(true);
  assert.equal(soundEngine.isMusicEnabled(), true);
  soundEngine.setMusicEnabled(false);
  assert.equal(soundEngine.isMusicEnabled(), false);
});
