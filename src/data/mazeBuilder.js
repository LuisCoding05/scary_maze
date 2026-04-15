function createSeededRandom(seed) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

function createMaze(rows, cols, seed) {
  const rand = createSeededRandom(seed)
  const grid = Array.from({ length: rows }, () => Array(cols).fill('#'))

  const cellAt = (row, col) => grid[row][col]
  const setCell = (row, col, value) => {
    grid[row][col] = value
  }

  const inBounds = (row, col) => row > 0 && row < rows - 1 && col > 0 && col < cols - 1
  const directions = [
    { dr: -2, dc: 0 },
    { dr: 2, dc: 0 },
    { dr: 0, dc: -2 },
    { dr: 0, dc: 2 },
  ]

  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1))
      const temp = items[i]
      items[i] = items[j]
      items[j] = temp
    }
    return items
  }

  const carve = (startRow, startCol) => {
    const stack = [{ row: startRow, col: startCol }]
    setCell(startRow, startCol, '.')

    while (stack.length > 0) {
      const current = stack[stack.length - 1]
      const neighbors = shuffle(
        directions
          .map((direction) => ({
            row: current.row + direction.dr,
            col: current.col + direction.dc,
            betweenRow: current.row + direction.dr / 2,
            betweenCol: current.col + direction.dc / 2,
          }))
          .filter((item) => inBounds(item.row, item.col) && cellAt(item.row, item.col) === '#'),
      )

      if (neighbors.length === 0) {
        stack.pop()
        continue
      }

      const next = neighbors[0]
      setCell(next.betweenRow, next.betweenCol, '.')
      setCell(next.row, next.col, '.')
      stack.push({ row: next.row, col: next.col })
    }
  }

  carve(1, 1)

  // Force a simple entry and exit on the accessible path
  grid[1][0] = '#'
  grid[rows - 2][cols - 1] = '#'

  return grid
}

function buildWallsFromGrid(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const walls = []
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (grid[row][col] === '#') {
        walls.push({
          x: col / cols,
          y: row / rows,
          w: 1 / cols,
          h: 1 / rows,
        })
      }
    }
  }
  return walls
}

function buildLevel({ id, name, rows, cols, seed, pathWidth }) {
  const grid = createMaze(rows, cols, seed)
  const gridRows = grid.length
  const gridCols = grid[0].length

  const start = {
    x: 1.5 / gridCols,
    y: 1.5 / gridRows,
  }

  const end = {
    x: (gridCols - 2 + 0.5) / gridCols,
    y: (gridRows - 2 + 0.5) / gridRows,
  }

  return {
    id,
    name,
    pathWidth,
    rows: gridRows,
    cols: gridCols,
    grid,
    start,
    end,
    walls: buildWallsFromGrid(grid),
  }
}

export function createLevels(levelDefinitions) {
  return levelDefinitions.map((definition) => buildLevel(definition))
}
