import { createLevels } from './mazeBuilder.js'

const rawLevels = [
  {
    id: 1,
    name: 'Nivel 1 — Fácil',
    rows: 13,
    cols: 25,
    seed: 123,
    pathWidth: 0.06,
  },
  {
    id: 2,
    name: 'Nivel 2 — Medio',
    rows: 17,
    cols: 33,
    seed: 456,
    pathWidth: 0.045,
  },
  {
    id: 3,
    name: 'Nivel 3 — Difícil',
    rows: 21,
    cols: 41,
    seed: 789,
    pathWidth: 0.03,
  },
]

export default createLevels(rawLevels)
