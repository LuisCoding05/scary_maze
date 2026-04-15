import { useCallback, useEffect, useRef, useState } from 'react'

const PLAYER_RADIUS = 4
const FLASH_DURATION = 300

function getCanvasCoords(event, canvas) {
  const rect = canvas.getBoundingClientRect()
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  }
}

function scaleRect(rect, width, height) {
  return {
    x: rect.x * width,
    y: rect.y * height,
    w: rect.w * width,
    h: rect.h * height,
  }
}

function pointCollidesWall(point, wall) {
  const px = point.x
  const py = point.y
  const half = PLAYER_RADIUS
  return px + half > wall.x && px - half < wall.x + wall.w && py + half > wall.y && py - half < wall.y + wall.h
}

function isOutsideBounds(point, width, height) {
  return point.x - PLAYER_RADIUS < 0 || point.y - PLAYER_RADIUS < 0 || point.x + PLAYER_RADIUS > width || point.y + PLAYER_RADIUS > height
}

export default function useMaze(canvasRef, level, enabled) {
  const [fails, setFails] = useState(0)
  const [hasWon, setHasWon] = useState(false)
  const [failed, setFailed] = useState(false)
  const [flash, setFlash] = useState(false)
  const [playerPosition, setPlayerPosition] = useState(level.start)
  const [hasMoved, setHasMoved] = useState(false)
  const resetTimeout = useRef(null)

  const resetLevel = useCallback(() => {
    setPlayerPosition(level.start)
    setFlash(false)
    setHasWon(false)
    setFailed(false)
    setHasMoved(false)
  }, [level])

  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current
    const handleCollision = () => {
      if (!enabled || hasWon || failed) return
      setFails((current) => current + 1)
      setFailed(true)
      setFlash(true)
      resetTimeout.current = globalThis.setTimeout(() => setFlash(false), FLASH_DURATION)
    }

    const handleMove = (event) => {
      if (!enabled || hasWon || failed) return
      event.preventDefault()
      const point = getCanvasCoords(event, canvas)
      const width = canvas.width
      const height = canvas.height
      const normalizedPoint = { x: point.x / width, y: point.y / height }
      if (!hasMoved) {
        setPlayerPosition(normalizedPoint)
        setHasMoved(true)
        return
      }
      const walls = level.walls.map((wall) => scaleRect(wall, width, height))
      const isOutside = isOutsideBounds(point, width, height)
      const hitWall = walls.some((wall) => pointCollidesWall(point, wall))
      if (isOutside || hitWall) {
        handleCollision()
        return
      }
      setPlayerPosition(normalizedPoint)
      const endRadius = level.end.radius || 0.02
      const targetX = level.end.x * width
      const targetY = level.end.y * height
      const radius = endRadius * width
      const distanceSquared = (point.x - targetX) ** 2 + (point.y - targetY) ** 2
      if (distanceSquared <= radius * radius) {
        setHasWon(true)
      }
    }

    canvas.addEventListener('pointermove', handleMove)
    canvas.addEventListener('pointerleave', handleCollision)

    return () => {
      canvas.removeEventListener('pointermove', handleMove)
      canvas.removeEventListener('pointerleave', handleCollision)
      if (resetTimeout.current) {
        globalThis.clearTimeout(resetTimeout.current)
      }
    }
  }, [canvasRef, enabled, failed, hasWon, level, resetLevel, hasMoved])

  return {
    fails,
    hasWon,
    failed,
    retryLevel: resetLevel,
    playerPosition,
    flash,
  }
}
