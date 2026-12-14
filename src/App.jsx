import './App.css'

function App() {
  return (
    <main className="launcher">
      <header className="launcher-header">
        <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
        <span>Frontend practice</span>
        <span className="session-label">WORKSPACE 01</span>
      </header>

      <section className="launcher-content" aria-labelledby="page-title">
        <p className="eyebrow">Choose an environment</p>
        <h1 id="page-title">Where are you building today?</h1>

        <div className="workspace-list">
          <a className="workspace-link react-workspace" href="/react-based/">
            <span className="workspace-number">01</span>
            <span className="workspace-copy">
              <span className="workspace-title">React-based</span>
              <span className="workspace-meta">JSX <i /> Components <i /> State</span>
            </span>
            <span className="workspace-arrow" aria-hidden="true">&rarr;</span>
          </a>

          <a className="workspace-link vanilla-workspace" href="/pure-js/">
            <span className="workspace-number">02</span>
            <span className="workspace-copy">
              <span className="workspace-title">Pure JavaScript</span>
              <span className="workspace-meta">Functions <i /> DOM <i /> Events</span>
            </span>
            <span className="workspace-arrow" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </section>

      <footer className="launcher-footer">
        <span>React and browser-native JavaScript</span>
        <span>Local practice environment</span>
      </footer>
    </main>
  )
}

export default App
