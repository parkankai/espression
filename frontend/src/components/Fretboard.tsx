import { useState } from 'react'
import { defaultTuning, tunings } from '../data/tunings'
import { getNoteName, getPitchClass, NOTE_NAMES } from '../music/notes'
import type { NoteName } from '../music/notes'
import { SCALE_INTERVALS } from '../music/scales'
import './Fretboard.css'

const frets = Array.from({ length: 24 }, (_, index) => index + 1)
const scales = Object.keys(SCALE_INTERVALS)
const singleDotFretMarker = [3, 5, 7, 9, 15, 17, 19, 21]
const doubleDotFretMarker = [12, 24]

function Fretboard() {
  const [tuningId, setTuningId] = useState(defaultTuning.id)
  const [rootNote, setRootNote] = useState<NoteName>('C')
  const [selectedPosition, setSelectedPosition] = useState<{
    stringIndex: number
    fret: number
  } | null>(null)

  const selectedTuning =
    tunings.find((tuning) => tuning.id === tuningId) ?? defaultTuning
  const selectedString = selectedPosition
    ? selectedTuning.strings[selectedPosition.stringIndex]
    : undefined
  const selectedNote = selectedPosition && selectedString
    ? getNoteName(getPitchClass(selectedString, selectedPosition.fret))
    : null

  return (
    <section className="fretboard-container">
      <div className="fret-numbers">
        <span />
        {frets.map((fret) => <span key={fret}>{fret}</span>)}
      </div>

      <div className="fretboard">
        {selectedTuning.strings.map((stringName, stringIndex) => {
          return (
            <div className="string-row" key={stringIndex}>
              <span className="string-name">
                {stringName}
              </span>
              {frets.map((fret) => {
                const pitchClass = getPitchClass(stringName, fret)
                const noteName = getNoteName(pitchClass)
                const label = `String ${stringIndex + 1}, fret ${fret}: ${noteName}`

                return (
                  <button
                    className="fret"
                    type="button"
                    key={fret}
                    title={label}
                    aria-label={label}
                    onClick={() => setSelectedPosition({ stringIndex, fret })}
                  >
                    {((singleDotFretMarker.includes(fret) && stringIndex === 2) ||
                      (doubleDotFretMarker.includes(fret) &&
                        (stringIndex === 3 || stringIndex === 1))) && (
                      <span className="fret-marker" aria-hidden="true" />
                    )}
                    <span className="note">
                      {noteName}
                    </span>
                  </button>
                )
              })}
            </div>
          )
        })}
      </div>

      <div className="fretboard-controls">
        <label className="key-selector">
          <span>Tuning</span>
          <select value={tuningId} onChange={(event) => setTuningId(event.target.value)}>
            {tunings.map((tuning) => (
              <option key={tuning.id} value={tuning.id}>{tuning.name}</option>
            ))}
          </select>
        </label>

        <label className="key-selector">
          <span>Key</span>
          <select value={rootNote} onChange={(event) => setRootNote(event.target.value as NoteName)}>
            {NOTE_NAMES.map((note) => (
              <option key={note} value={note}>{note}</option>
            ))}
          </select>
        </label>

        <div className="scale-options">
          {scales.map((scale) => (
            <button
              key={scale}
              type="button"
              className="scale-option"
            >
              {scale}
            </button>
          ))}
        </div>
      </div>
      <p role="status">
        {selectedPosition && selectedNote
          ? `String ${selectedPosition.stringIndex + 1}, fret ${selectedPosition.fret}: ${selectedNote}`
          : 'Click a fret to inspect its note.'}
      </p>
    </section>
  )
}

export default Fretboard
