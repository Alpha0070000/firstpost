import './App.css'

function App() {
  return (
    <main className="shell">
      <header className="shell__top">
        <span className="shell__brand">FirstPost</span>
        <span className="shell__badge">M0 · shell deployed</span>
      </header>

      <section className="hero">
        <p className="hero__kicker">AWS Amplify Your Ideas · #commercial-potential</p>
        <h1 className="hero__title">
          Your saved tutorials are not a plan.
          <br />
          <em>This is Day 1.</em>
        </h1>
        <p className="hero__lede">
          FirstPost is a workbench for new creators who have saved dozens of
          “how to start” tutorials and still haven’t posted. It turns the saved
          pile into one concrete step for today, a 7-day launch plan, and a
          first content pack you can actually shoot, write, or publish.
        </p>
        <div className="hero__roads" aria-label="How FirstPost works">
          <div className="road">
            <span className="road__num">1</span>
            <div>
              <h2>Pick a lane</h2>
              <p>Plain-language questions pick one of four tracks and show what it will really take.</p>
            </div>
          </div>
          <div className="road">
            <span className="road__num">2</span>
            <div>
              <h2>Follow 7 days</h2>
              <p>One 30–60 minute task per day, with a “done when” check. Ten-post runway included.</p>
            </div>
          </div>
          <div className="road">
            <span className="road__num">3</span>
            <div>
              <h2>Ship your first pack</h2>
              <p>Topic card, three titles, script with timing, shot list, cover copy, and a publish checklist.</p>
            </div>
          </div>
        </div>
        <p className="hero__note">
          The working workbench (wizard → 7-day plan → first pack → example
          project) lands here at M1. No login needed. Runs in your browser.
        </p>
      </section>

      <footer className="shell__foot">
        <span>Built with the AWS Amplify Gen 3 skill · deployed with aws amplifygen3</span>
        <span>ap-southeast-2 · Amplify Basic · $0</span>
      </footer>
    </main>
  )
}

export default App
