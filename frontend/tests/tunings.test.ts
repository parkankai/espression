import assert from 'node:assert/strict'
import { test } from 'node:test'
import { defaultTuning, tunings } from '../src/data/tunings.ts'
import { getNoteName, getPitchClass, NOTE_NAMES } from '../src/music/notes.ts'

test('tuning presets have unique IDs and valid open-string notes', () => {
  assert.ok(tunings.length > 0)
  assert.equal(new Set(tunings.map((tuning) => tuning.id)).size, tunings.length)
  for (const tuning of tunings) {
    assert.ok(tuning.id.trim())
    assert.ok(tuning.name.trim())
    assert.ok(tuning.strings.length > 0)
    for (const note of tuning.strings) assert.ok(NOTE_NAMES.includes(note))
  }
  assert.ok(tunings.includes(defaultTuning))
  assert.equal(defaultTuning.id, 'standard')
})

test('Standard and Drop D use first-to-sixth string display order', () => {
  const standard = tunings.find((tuning) => tuning.id === 'standard')
  const dropD = tunings.find((tuning) => tuning.id === 'drop-d')
  assert.ok(standard)
  assert.ok(dropD)
  assert.deepEqual(standard.strings, ['E', 'B', 'G', 'D', 'A', 'E'])
  assert.deepEqual(dropD.strings, ['E', 'B', 'G', 'D', 'A', 'D'])
})

test('changing to Drop D recalculates only the sixth string, and switching back restores it', () => {
  const standard = tunings.find((tuning) => tuning.id === 'standard')
  const dropD = tunings.find((tuning) => tuning.id === 'drop-d')
  assert.ok(standard)
  assert.ok(dropD)
  const notesAtFret = (tuning: typeof standard, fret: number) =>
    tuning.strings.map((note) => getNoteName(getPitchClass(note, fret)))

  assert.deepEqual(notesAtFret(standard, 1), ['F', 'C', 'G#', 'D#', 'A#', 'F'])
  assert.deepEqual(notesAtFret(dropD, 1), ['F', 'C', 'G#', 'D#', 'A#', 'D#'])
  for (let fret = 0; fret <= 24; fret += 1) {
    const before = notesAtFret(standard, fret)
    const after = notesAtFret(dropD, fret)
    assert.deepEqual(after.slice(0, 5), before.slice(0, 5))
    assert.equal((getPitchClass(standard.strings[5], fret) - getPitchClass(dropD.strings[5], fret) + 12) % 12, 2)
    assert.deepEqual(notesAtFret(standard, fret), before)
  }
})
