import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyAction, initialPet, removeEntry } from './src/pet.ts';

test('Кормление меняет только сытость и не мутирует исходный объект', () => {
  const before = { ...initialPet };
  const after = applyAction(before, 'feed');
  assert.deepEqual(after, { fullness: 70, energy: 50, mood: 50 });
  assert.notEqual(after, before);
  assert.deepEqual(before, { fullness: 50, energy: 50, mood: 50 });
});

test('Игра и сон последовательно меняют показатели', () => {
  const played = applyAction(initialPet, 'play');
  assert.deepEqual(played, { fullness: 45, energy: 40, mood: 65 });
  assert.deepEqual(applyAction(played, 'sleep'), { fullness: 35, energy: 65, mood: 65 });
});

test('Показатели остаются в диапазоне от 0 до 100', () => {
  assert.deepEqual(applyAction({ fullness: 95, energy: 50, mood: 50 }, 'feed'), { fullness: 100, energy: 50, mood: 50 });
  assert.deepEqual(applyAction({ fullness: 3, energy: 4, mood: 95 }, 'play'), { fullness: 0, energy: 0, mood: 100 });
  assert.deepEqual(applyAction({ fullness: 7, energy: 92, mood: 50 }, 'sleep'), { fullness: 0, energy: 100, mood: 50 });
});

test('Удаление убирает только выбранную запись и сохраняет исходный журнал', () => {
  const entries = [{ id: 1, action: 'feed' }, { id: 2, action: 'sleep' }, { id: 3, action: 'play' }];
  assert.deepEqual(removeEntry(entries, 2), [entries[0], entries[2]]);
  assert.equal(entries.length, 3);
});
