export const NOTE_NAMES = [
    'C', 'C#', 'D', 'D#', 'E', 'F',
    'F#', 'G', 'G#', 'A', 'A#', 'B',
] as const

export type NoteName = typeof NOTE_NAMES[number]

export function getPitchClass(openNote: NoteName, fret: number) {
    return (NOTE_NAMES.indexOf(openNote) + fret) % 12
}

export function getNoteName(pitchClass: number) {
    return NOTE_NAMES[pitchClass % 12]
}