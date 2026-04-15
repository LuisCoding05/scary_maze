import { useEffect, useMemo, useRef, useState } from 'react'
import useMaze from '../hooks/useMaze.js'

const WALL_COLOR = '#00f'
const BACKGROUND_COLOR = '#000'
const END_COLOR = '#0f0'
const START_COLOR = '#ff0'
const PLAYER_COLOR = '#f00'
const END_RADIUS = 0.02

function drawLevel(canvas, level, player, flash) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = BACKGROUND_COLOR
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.fillStyle = WALL_COLOR
  level.walls.forEach((wall) => {
    ctx.fillRect(wall.x * canvas.width, wall.y * canvas.height, wall.w * canvas.width, wall.h * canvas.height)
  })

  const startX = level.start.x * canvas.width
  const startY = level.start.y * canvas.height
  const startRadius = 6
  ctx.fillStyle = START_COLOR
  ctx.beginPath()
  ctx.arc(startX, startY, startRadius, 0, Math.PI * 2)
  ctx.fill()

  const targetX = level.end.x * canvas.width
  const targetY = level.end.y * canvas.height
  const radius = (level.end.radius || END_RADIUS) * canvas.width
  ctx.fillStyle = END_COLOR
  ctx.beginPath()
  ctx.arc(targetX, targetY, radius, 0, Math.PI * 2)
  ctx.fill()

  if (player) {
    const playerX = player.x * canvas.width
    const playerY = player.y * canvas.height
    ctx.fillStyle = PLAYER_COLOR
    ctx.beginPath()
    ctx.arc(playerX, playerY, 4, 0, Math.PI * 2)
    ctx.fill()
  }

  if (flash) {
    ctx.fillStyle = 'rgba(255,0,0,0.18)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }
}

export default function GameScreen({ level, onMenu, onComplete }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [sizeKey, setSizeKey] = useState(0)
  const [started, setStarted] = useState(false)
  const { fails, hasWon, failed, retryLevel, playerPosition, flash } = useMaze(canvasRef, level, started)

  const statusText = useMemo(() => {
    if (hasWon) return 'Completado'
    if (failed) return 'Has fallado, pulsa reintentar'
    if (!started) return 'Pulsa empezar para comenzar'
    return 'En curso'
  }, [hasWon, failed, started])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!(canvas && container)) return

    const updateSize = () => {
      const { width, height } = container.getBoundingClientRect()
      const canvasWidth = Math.max(320, Math.floor(width))
      const canvasHeight = Math.max(240, Math.floor(height))
      canvas.width = canvasWidth
      canvas.height = canvasHeight
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      setSizeKey((key) => key + 1)
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(container)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    drawLevel(canvas, level, playerPosition, flash)
  }, [level, playerPosition, flash, sizeKey])

  useEffect(() => {
    if (hasWon) {
      onComplete(level.id, fails)
    }
  }, [hasWon, level.id, fails, onComplete])

  return (
    <main className="screen game-panel">
      <div className="game-hud">
        <div className="hud-item">Nivel: {level.name}</div>
        <div className="hud-item">Fallos: <strong>{fails}</strong></div>
        <button type="button" onClick={onMenu} className="secondary-button">
          Menú
        </button>
      </div>
      <div ref={containerRef} className="canvas-frame">
        <canvas ref={canvasRef} />
        {(!started || failed) && (
          <div
            className="retry-overlay"
            style={{
              left: `${level.start.x * 100}%`,
              top: `${level.start.y * 100}%`,
            }}
          >
            <button
              type="button"
              onClick={() => {
                retryLevel()
                setStarted(false)
                if (!failed) setStarted(true)
              }}
              className="secondary-button"
            >
              {!started ? 'Empezar' : 'Reintentar'}
            </button>
          </div>
        )}
      </div>
      <div style={{ marginTop: '10px', color: '#ccc', fontSize: '0.7rem' }}>
        {statusText}. Mueve el cursor por el camino, evita las paredes azules.
      </div>
    </main>
  )
}
