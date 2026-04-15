import PropTypes from 'prop-types'
import LevelCard from '../components/LevelCard.jsx'

export default function LevelSelectScreen({ levels, unlockedLevels, onSelect, onBack }) {
  return (
    <main className="screen select-panel">
      <div className="title-panel">
        <h1>Selecciona nivel</h1>
        <p>Elige un nivel y atraviesa el laberinto sin tocar las paredes.</p>
        <div className="screen-actions">
          <button type="button" onClick={onBack} className="secondary-button">
            Volver
          </button>
        </div>
      </div>
      <div className="level-grid">
        {levels.map((level) => (
          <LevelCard
            key={level.id}
            level={level}
            unlocked={unlockedLevels.includes(level.id)}
            onSelect={onSelect}
          />
        ))}
      </div>
    </main>
  )
}

LevelSelectScreen.propTypes = {
  levels: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number.isRequired })).isRequired,
  unlockedLevels: PropTypes.arrayOf(PropTypes.number).isRequired,
  onSelect: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
}
