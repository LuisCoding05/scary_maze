import PropTypes from 'prop-types'
import { useState } from 'react'

export default function WinScreen({ data, rankings, onNextLevel, onMenu }) {
  const [showRanking, setShowRanking] = useState(false)

  return (
    <main className="screen win-panel">
      <div className="title-panel">
        <h1>¡Victoria!</h1>
        <p>Has completado {data.levelName}</p>
        <p>Fallos totales acumulados: {data.totalFails}</p>
        <div className="screen-actions">
          {data.nextLevelId ? (
            <button type="button" onClick={() => onNextLevel(data.nextLevelId)}>
              Siguiente nivel
            </button>
          ) : (
            <button type="button" onClick={() => setShowRanking(true)}>
              Ver ranking de fallos
            </button>
          )}
          <button type="button" onClick={onMenu} className="secondary-button">
            Menú
          </button>
        </div>
      </div>
      {!data.nextLevelId && showRanking && (
        <div className="rank-list">
          <h2>Mejores intentos</h2>
          {rankings.length > 0 ? (
            rankings.map((entry, index) => (
              <div key={entry.date} className="rank-item">
                <span>{index + 1}. {entry.score} fallos</span>
                <span>{new Date(entry.date).toLocaleDateString()}</span>
              </div>
            ))
          ) : (
            <p>No hay intentos guardados todavía.</p>
          )}
        </div>
      )}
    </main>
  )
}

WinScreen.propTypes = {
  data: PropTypes.shape({
    levelName: PropTypes.string.isRequired,
    totalFails: PropTypes.number.isRequired,
    nextLevelId: PropTypes.number,
  }).isRequired,
  rankings: PropTypes.arrayOf(
    PropTypes.shape({
      score: PropTypes.number.isRequired,
      date: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onNextLevel: PropTypes.func.isRequired,
  onMenu: PropTypes.func.isRequired,
}
