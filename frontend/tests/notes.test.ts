import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getNoteName, getPitchClass, NOTE_NAMES } from '../src/music/notes.ts'

test('open strings retain their note at fret zero', () => {
  for (const note of NOTE_NAMES) {
    assert.equal(getNoteName(getPitchClass(note, 0)), note)
  }
})

test('each fret advances one semitone, including B-to-C wraparound', () => {
  const expectedFromE = ['E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B', 'C', 'C#', 'D', 'D#', 'E']
  expectedFromE.forEach((expected, fret) => {
    assert.equal(getNoteName(getPitchClass('E', fret)), expected, `E string, fret ${fret}`)
  })
  assert.equal(getPitchClass('B', 1), 0)
  assert.equal(getNoteName(getPitchClass('B', 1)), 'C')
})

test('frets 12 and 24 repeat every open-string note', () => {
  for (const note of NOTE_NAMES) {
    for (const fret of [12, 24]) {
      assert.equal(getNoteName(getPitchClass(note, fret)), note, `${note}, fret ${fret}`)
    }
  }
})

test('all supported frets produce valid pitch classes and advance chromatically', () => {
  for (const note of NOTE_NAMES) {
    for (let fret = 0; fret <= 24; fret += 1) {
      const pitchClass = getPitchClass(note, fret)
      assert.ok(Number.isInteger(pitchClass) && pitchClass >= 0 && pitchClass < 12)
      assert.ok(NOTE_NAMES.includes(getNoteName(pitchClass)))
      if (fret > 0) {
        const previous = getPitchClass(note, fret - 1)
        assert.equal((pitchClass - previous + 12) % 12, 1)
      }
    }
  }
})

test('note lookup wraps at octave boundaries', () => {
  assert.equal(getNoteName(0), 'C')
  assert.equal(getNoteName(11), 'B')
  assert.equal(getNoteName(12), 'C')
  assert.equal(getNoteName(25), 'C#')
})
