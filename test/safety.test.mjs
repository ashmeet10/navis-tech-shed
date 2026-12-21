import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lessons } from '../lessons.mjs';
import { safetyCase } from '../safety.mjs';

test('covering everything does not solve a photo and a correction preserves the other covers', () => {
  const state = safetyCase(lessons.privacy.challenges[0][0]);
  state.toggle(0);
  state.check();
  assert.ok(state.inspecting);
  assert.match(state.clue(), /No photo/);
  state.toggle(2);
  state.toggle(1);
  state.toggle(3);
  state.check();
  assert.match(state.feedback, /Star sticker/);
  state.toggle(1);
  state.toggle(3);
  state.check();
  assert.ok(!state.inspecting);
  assert.match(state.step.prompt, /photo/);
});

test('a senior inbox needs both flags, then a safe response and an independent check', () => {
  const state = safetyCase(lessons.scam.challenges[1][0]);
  state.toggle(1);
  state.check();
  assert.ok(state.inspecting);
  assert.match(state.clue(), /seconds/);
  state.toggle(2);
  state.check();
  state.choose(0);
  assert.match(state.why(), /reply/);
  assert.equal(state.history.length, 0);
  state.choose(2);
  assert.match(state.clue(), /club or school/);
  state.choose(0);
  assert.equal(state.step, undefined);
});

test('a bystander can retry an unhelpful action without repeating earlier decisions', () => {
  const state = safetyCase(lessons.kindness.challenges[1][1]);
  assert.match(state.clue(), /Sam/);
  state.choose(1);
  state.choose(1);
  assert.match(state.feedback, /More people/);
  assert.equal(state.history.length, 1);
  state.choose(0);
  assert.match(state.clue(), /report or block/);
  state.choose(1);
  assert.equal(state.step, undefined);
  assert.equal(state.feedback, '');
});

test('every case in both bands has a complete path with specific clues and a fresh replay', () => {
  for (const id of ['privacy', 'scam', 'kindness']) {
    for (const challenge of lessons[id].challenges.flat()) {
      const state = safetyCase(challenge);
      if (state.inspecting) {
        challenge.details.forEach((detail, i) => {
          if (detail.reason) state.toggle(i);
        });
        state.check();
        assert.ok(!state.inspecting, challenge.name);
      }
      for (const step of challenge.steps) {
        assert.ok(state.clue(), challenge.name);
        const safe = step.choices.findIndex(([, , ok]) => ok);
        assert.notEqual(safe, -1, challenge.name);
        state.choose(safe);
      }
      assert.equal(state.step, undefined);
      assert.ok(state.why());
      assert.equal(safetyCase(challenge).history.length, 0);
    }
  }
});
