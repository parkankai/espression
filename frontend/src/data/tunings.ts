import type { NoteName } from '../music/notes'

export type Tuning = {
  id: string
  name: string
  strings: NoteName[]
}

// String order: first string (highest) to sixth string (lowest).
export const tunings: Tuning[] = [
  {
    id: 'standard',
    name: 'Standard',
    strings: ['E', 'B', 'G', 'D', 'A', 'E'],
  },
  {
    id: 'drop-d',
    name: 'Drop D',
    strings: ['E', 'B', 'G', 'D', 'A', 'D'],
  },
]

export const defaultTuning = tunings[0]!
