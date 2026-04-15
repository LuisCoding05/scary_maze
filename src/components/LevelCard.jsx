import PropTypes from 'prop-types'

export default function LevelCard({ level, unlocked, onSelect }) {
  const widthPercent = Math.min(100, Math.round(level.pathWidth * 1000))
  return (
    <article className={`level-card ${unlocked ? '' : 'locked'}`}>
      <div>
        <h2>{level.name}</h2>
        <p>Ancho de pasillo: {Math.round(level.pathWidth * 100)}%</p>
      </div>
      <div className="lane-sample">
        <div className="lane-width" style={{ width: `${widthPercent}%` }} />
      </div>
      <div>
        <p>{unlocked ? 'Desbloqueado' : 'Bloqueado'}</p>
      </div>
      <button type="button" onClick={() => onSelect(level.id)} disabled={!unlocked}>
        {unlocked ? 'JUGAR' : 'BLOQUEADO'}
      </button>
    </article>
  )
}

LevelCard.propTypes = {
  level: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    pathWidth: PropTypes.number.isRequired,
  }).isRequired,
  unlocked: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
}
