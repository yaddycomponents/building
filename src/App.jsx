import { useState } from 'react'
import Building1 from './Building1'
import Building2 from './Building2'
import Building3 from './Building3'
// Day 2 versions (Sai's refactor), ready to swap in:
// import Building1Refactor from './building1_refactor'
// import RoutingDemo from './routing'

function App() {
  const [mainPowerOn, setMainPowerOn] = useState(true)
  // One breaker per building, between the main breaker and the rooms.
  const [buildingPower, setBuildingPower] = useState({ 1: true, 2: true, 3: true })

  const toggleBuilding = (n) =>
    setBuildingPower(prev => ({ ...prev, [n]: !prev[n] }))

  const liveBuildings = mainPowerOn
    ? Object.values(buildingPower).filter(Boolean).length
    : 0

  return (
    <div className={`app ${mainPowerOn ? 'power-on' : 'power-off'}`}>
      <header className="app-header">
        <div className="app-title">
          <p className="eyebrow">Day 1 · Prop drilling</p>
          <h1>Building Power Management</h1>
          <p className="subtitle">
            One main switch and a breaker per building power 9 floors and 27 rooms.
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

      <footer className="power-meter">
        <span className="meter-dot" />
        <span className="power-reading">
          {mainPowerOn ? 'System active' : 'System offline'}
        </span>
        <span className="power-warning">
          {!mainPowerOn
            ? 'Main breaker is off: every room is disabled'
            : `${liveBuildings} of 3 buildings receiving power`}
        </span>
      </footer>
    </div>
  )
}

export default App
