const LoadingScreen = ({ message = 'Getting things ready' }) => (
  <main className="loading-screen" role="status" aria-live="polite" aria-busy="true">
    <div className="loading-screen__content">
      <div className="loading-screen__mark" aria-hidden="true">
        <span />
      </div>
      <div className="loading-screen__brand">briefly<span>.</span></div>
      <p className="loading-screen__message">{message}</p>
      <div className="loading-screen__progress" aria-hidden="true"><span /></div>
      <span className="loading-screen__hint">A little prep goes a long way</span>
    </div>
  </main>
)

export default LoadingScreen
