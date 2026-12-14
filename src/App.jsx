import { useState } from 'react'
import Building1 from './Building1'
import Building2 from './Building2'
import Building3 from './Building3'
import Sparks from './Sparks'
import AvengersLogo from './AvengersLogo'
import Doom from './Doom'
import { useDoom } from './context/DoomContext'
// Day 2 versions (Sai's refactor), ready to swap in:
// import Building1Refactor from './building1_refactor'
// import RoutingDemo from './routing'

function App() {
  const [mainPowerOn, setMainPowerOn] = useState(true)
  // One breaker per tower section (a Building component), between the main breaker and the rooms.
  const [buildingPower, setBuildingPower] = useState({ 1: true, 2: true, 3: true })

  const toggleBuilding = (n) =>
    setBuildingPower(prev => ({ ...prev, [n]: !prev[n] }))

  // Global state: App doesn't own Doom, it just reads him from the context.
  const doom = useDoom()

  const liveBuildings = mainPowerOn
    ? Object.values(buildingPower).filter(Boolean).length
    : 0

  return (
    <div className={`app ${mainPowerOn ? 'power-on' : 'power-off'} ${doom.inside ? 'doom-inside' : ''}`}>
      <header className="app-header">
        <div className="app-title">
          <p className="eyebrow">Day 1 · Prop drilling</p>
          <h1>Avengers Tower Power</h1>
          <p className="subtitle">
            One main switch and a breaker per team section power 9 levels and 27 hero rooms.
            Every room receives <code>mainPowerOn</code> as a prop, passed down by hand.
          </p>
        </div>
      </header>

      <div className="power-feed">
        <div className="main-circuit-breaker">
          <span className="breaker-mark">ON</span>
          <button
            type="button"
            className={`main-switch ${mainPowerOn ? 'on' : ''}`}
            onClick={() => setMainPowerOn(!mainPowerOn)}
            aria-pressed={mainPowerOn}
            aria-label="Main power"
          >
            <Sparks key={String(mainPowerOn)} size={1.4} />
            <span className="lever" />
          </button>
          <span className="breaker-mark">OFF</span>
          <div className="breaker-readout">
            <span className="breaker-name">Main breaker</span>
            <code>mainPowerOn = {String(mainPowerOn)}</code>
          </div>
        </div>

        <div className="power-line" aria-hidden="true">
          <code>{'<Building mainPowerOn={…} />'}</code>
        </div>
      </div>

      <section className="avengers-tower">
        <Doom />
        <div className="tower-crown">
          <AvengersLogo lit={mainPowerOn} />
          <h2 className="tower-name">Avengers Tower</h2>
          {/* Hidden until Doctor Doom's light is on (CSS :has, see App.css) */}
          <p className="doomsday-banner">Doomsday</p>
        </div>

      {/* Sections are written 1, 2, 3; CSS stacks Avengers Prime on top. */}
      <main className="buildings-container">
        <Building1
          mainPowerOn={mainPowerOn}
          buildingPowerOn={buildingPower[1]}
          onToggleBuilding={() => toggleBuilding(1)}
        />
        <Building2
          mainPowerOn={mainPowerOn}
          buildingPowerOn={buildingPower[2]}
          onToggleBuilding={() => toggleBuilding(2)}
        />
        <Building3
          mainPowerOn={mainPowerOn}
          buildingPowerOn={buildingPower[3]}
          onToggleBuilding={() => toggleBuilding(3)}
        />
      </main>
        <div className="tower-base" aria-hidden="true" />
      </section>

      <footer className="power-meter">
        <span className="meter-dot" />
        <span className="power-reading">
          {mainPowerOn ? 'System active' : 'System offline'}
        </span>
        <span className="power-warning">
          {!mainPowerOn
            ? 'Main breaker is off: every room is disabled'
            : `${liveBuildings} of 3 sections receiving power`}
        </span>
      </footer>

      <section className="credits" aria-label="Credits">
        <h2>Credits</h2>
        <dl>
          <dt>Characters</dt>
          <dd>Avengers, Guardians of the Galaxy, X-Men, Fantastic Four, Doctor Doom and all character names and images belong to Marvel. Fan-made teaching demo, not affiliated with or endorsed by Marvel or Disney.</dd>
          <dt>Music</dt>
          <dd>"Come and Get Your Love" by Redbone (1974), 30 second clip, played in Star-Lord's room.</dd>
          <dt>Voice</dt>
          <dd>"I am Groot" clip, played in Groot's room.</dd>
          <dt>Icons</dt>
          <dd>Avengers, Iron Man, Captain America and S.H.I.E.L.D. icons from SVG Repo, Modern UI Icons by Templarian, public domain.</dd>
          <dt>Fonts</dt>
          <dd>Neonderthaw, Inter and JetBrains Mono, from Google Fonts (SIL Open Font License).</dd>
          <dt>Built for</dt>
          <dd>React Day 1 (prop drilling) and Day 2 (hooks) intern sessions.</dd>
        </dl>
      </section>
    </div>
  )
}

export default App
