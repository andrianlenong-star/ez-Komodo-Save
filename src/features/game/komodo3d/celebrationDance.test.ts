import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCelebrationDance,
  computeHipWiggleVertexOffsetX,
} from './celebrationDance';

test('computeCelebrationDance performs a full 360-degree spin during spin phase and faces front afterward', () => {
  const start = computeCelebrationDance(0, 'victory');
  const midSpin = computeCelebrationDance(0.34, 'victory');
  const endSpin = computeCelebrationDance(0.679, 'victory');
  const postSpin = computeCelebrationDance(1.0, 'victory');

  assert.equal(start.spinY, 0);
  assert.ok(Math.abs(midSpin.spinY - Math.PI) < 0.05, 'Should face ~180° at midpoint of spin');
  assert.ok(endSpin.spinY > Math.PI * 1.95, 'Should finish close to full 360° turn');
  assert.ok(Math.abs(postSpin.spinY) < 0.2, 'Should hold near front angle while wiggling hips');
});

test('computeCelebrationDance swings hips alternately left and right with counter-tilted shoulders', () => {
  let minSway = Infinity;
  let maxSway = -Infinity;
  let sawOppositeTilt = false;

  for (let i = 0; i <= 40; i++) {
    const pose = computeCelebrationDance(i * 0.05, 'happy');
    minSway = Math.min(minSway, pose.hipSway);
    maxSway = Math.max(maxSway, pose.hipSway);
    if (Math.abs(pose.hipSway) > 0.05 && pose.hipSway * pose.tiltZ < 0) {
      sawOppositeTilt = true;
    }
  }

  assert.ok(minSway < -0.18, 'Hips should swing clearly to the left');
  assert.ok(maxSway > 0.18, 'Hips should swing clearly to the right');
  assert.ok(sawOppositeTilt, 'Shoulders should counter-tilt opposite the hips');
});

test('computeHipWiggleVertexOffsetX anchors feet at ground and peaks at hip height', () => {
  const feet = computeHipWiggleVertexOffsetX(0.0, 0.25);
  const ankle = computeHipWiggleVertexOffsetX(0.05, 0.25);
  const hip = computeHipWiggleVertexOffsetX(0.36, 0.25);
  const upper = computeHipWiggleVertexOffsetX(0.74, 0.25);

  assert.equal(feet, 0);
  assert.equal(ankle, 0);
  assert.ok(hip > 0.2, 'Waist/hip region should receive peak horizontal sway');
  assert.ok(upper < 0, 'Upper torso/head should gently counter-sway');
});
