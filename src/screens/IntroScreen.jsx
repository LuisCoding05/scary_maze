import PropTypes from 'prop-types'

export default function IntroScreen({ onPlay }) {
  return (
    <main className="screen select-panel">
      <div className="title-panel">
        <h1>The Maze</h1>
        <p>¿Eres capaz de llegar al final?</p>
        <div className="screen-actions">
          <button type="button" onClick={onPlay}>
            JUGAR
          </button>
        </div>
      </div>
    </main>
  )
}

IntroScreen.propTypes = {
  onPlay: PropTypes.func.isRequired,
}
