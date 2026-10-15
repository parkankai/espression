import './Fretboard.css'

const strings = ['E', 'B', 'G', 'D', 'A', 'E']
const frets = Array.from(
                    { length: 25 },
                    (_, fretNumber) => fretNumber
                 ) // same as const frets = [0 - 25]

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
                    {fret === 0 && (
                      <span className="note">{stringName}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      )
  }

export default Fretboard

