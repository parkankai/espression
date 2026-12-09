# espression

i am trying to learn

espression is a music learning companion application.
I am building it as a collection of possible knowledge my current instrument - the guitar, somewhat like a skill tree.
I intend to launch a usable MVP with an interactive fretboard, scales display and a metronome.

## Current status

The project is in early development. The current frontend includes:

- A responsive guitar fretboard
- Standard tuning
- Fret and string labels
- A React component structure for future scale and note interactions

Planned features include scale selection, highlighted roots and intervals, tap-to-play notes, a metronome, and saved settings.

## Technology stack

- **React** — user interface and reusable components
- **TypeScript** — typed application logic
- **Vite** — development server and production build tool
- **CSS** — layout and visual styling
- **ESLint** — code quality and linting
- **Web Audio API** — planned note playback and metronome functionality
- **Browser storage** — planned local settings persistence

The current implementation is frontend-only. A future version may add:

- Java and Spring Boot for backend APIs
- PostgreSQL for ideas, practice sessions, and progress history

## Getting started

From the frontend directory:

```bash
npm install
npm run dev
