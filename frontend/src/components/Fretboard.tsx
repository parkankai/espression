import './Fretboard.css'

const strings = ['E', 'B', 'G', 'D', 'A', 'E']
const frets = Array.from(
                    { length: 24 },
                    (_, fretNumber) => fretNumber + 1
                 ) // Frets 1 through 24
const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const scales = ['Major', 'Minor', 'Major Pentatonic', 'Minor Pentatonic']
const singleDotFretMarker = [3, 5, 7, 9, 15, 17, 19, 21]
const doubleDotFretMarker = [12, 24]

function Fretboard() {
      return (
        <section className="fretboard-container">
          <div className="fret-numbers">
            <span />
            {frets.map((fret) => (
              <span key={fret}>{fret}</span>
            ))}
          </div>

          <div className="fretboard">
            {strings.map((stringName, stringIndex) => (
              <div className="string-row" key={`${stringName}-${stringIndex}`}>
                <span className="string-name">{stringName}</span>

                {frets.map((fret) => (
                    <div className="fret" key={fret}>
                    {(
                        (singleDotFretMarker.includes(fret) && stringIndex === 2) ||
                        (doubleDotFretMarker.includes(fret) &&
                            (stringIndex === 3 || stringIndex === 1))
                    ) && (
                        <span className="fret-marker" aria-hidden="true" />
                    )}
                    </div>
                ))}
              </div>
            ))}
          </div>

            <div className="fretboard-controls">
                <label className="key-selector">
                    <span>Key</span>

                    <select defaultValue="C">
                        {notes.map((note) => (
                            <option key={note} value={note}>
                                {note}
                            </option>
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
        </section>
      )
  }

export default Fretboard

