import { useState, useReducer } from 'react'
import Sparks from './Sparks'

function lightReducer(state, action) {
  switch (action.type) {
    case 'TURN_ON':
      return { ...state, isOn: true }
    case 'TURN_OFF':
      return { ...state, isOn: false }
    case 'TOGGLE':
      return { ...state, isOn: !state.isOn }
    case 'BRIGHTNESS_UP':
      return { ...state, brightness: Math.min(100, state.brightness + 25) }
    case 'BRIGHTNESS_DOWN':
      return { ...state, brightness: Math.max(0, state.brightness - 25) }
    case 'EMERGENCY':
      return { isOn: true, brightness: 100 }
    default:
      return state
  }
}

function Building2({ mainPowerOn, buildingPowerOn, onToggleBuilding }) {
  // Power reaches this building's rooms only if the main breaker
  // AND this building's own breaker are both on.
  const powerOn = mainPowerOn && buildingPowerOn

  return (
    <div className={`building ${!powerOn ? 'no-power' : ''}`}>
      <div className="building-header">
        <h2>Avengers Prime</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          {powerOn ? 'Power Available' : 'No Power'}
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '6px', color: '#f59e0b' }}>
          <span style={{ fontWeight: '700' }}>#</span> = Advanced Controls (useReducer)
        </p>
        <button
          type="button"
          className={`building-breaker ${buildingPowerOn ? 'on' : ''}`}
          onClick={onToggleBuilding}
          aria-pressed={buildingPowerOn}
        >
          <Sparks key={String(buildingPowerOn)} />
          <span className="building-breaker-track"><span className="building-breaker-knob" /></span>
          Section breaker {buildingPowerOn ? 'ON' : 'OFF'}
        </button>
      </div>

      {!mainPowerOn ? (
        <div className="no-power-warning">MAIN POWER OFF - The whole tower is dark</div>
      ) : !buildingPowerOn ? (
        <div className="no-power-warning">SECTION BREAKER OFF - Only Avengers Prime is dark</div>
      ) : null}

      <Floor1_Building2 mainPowerOn={powerOn} />
      <Floor2_Building2 mainPowerOn={powerOn} />
      <Floor3_Building2 mainPowerOn={powerOn} />
    </div>
  )
}

function Floor1_Building2({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Level 7</div>
      <div className="rooms-container">
        <Room1A_Floor1_Building2 mainPowerOn={mainPowerOn} />
        <Room1B_Floor1_Building2 mainPowerOn={mainPowerOn} />
        <Room1C_Floor1_Building2 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Floor2_Building2({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Level 8</div>
      <div className="rooms-container">
        <Room2A_Floor2_Building2 mainPowerOn={mainPowerOn} />
        <Room2B_Floor2_Building2 mainPowerOn={mainPowerOn} />
        <Room2C_Floor2_Building2 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Floor3_Building2({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Level 9</div>
      <div className="rooms-container">
        <Room3A_Floor3_Building2 mainPowerOn={mainPowerOn} />
        <Room3B_Floor3_Building2 mainPowerOn={mainPowerOn} />
        <Room3C_Floor3_Building2 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Room1A_Floor1_Building2({ mainPowerOn }) {
  const [state, dispatch] = useReducer(lightReducer, { isOn: false, brightness: 75 })

  return (
    <div className="room">
      <div className="room-header">
        Spider-Man <span style={{ color: '#f59e0b', fontWeight: '700' }}>#</span>
      </div>
      <div className={`bulb ${state.isOn && mainPowerOn ? 'on' : 'off'}`} style={{
        opacity: mainPowerOn ? state.brightness / 100 : 0.3
      }}>
        LIGHT
      </div>
      <div style={{ display: 'grid', gap: '6px', marginBottom: '8px' }}>
        <button
          className="room-button"
          onClick={() => dispatch({ type: 'TOGGLE' })}
          disabled={!mainPowerOn}
          style={{ fontSize: '12px', padding: '8px' }}
        >
          Toggle
        </button>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          <button
            className="room-button"
            onClick={() => dispatch({ type: 'BRIGHTNESS_UP' })}
            disabled={!mainPowerOn}
            style={{ fontSize: '11px', padding: '6px' }}
          >
            +
          </button>
          <button
            className="room-button"
            onClick={() => dispatch({ type: 'BRIGHTNESS_DOWN' })}
            disabled={!mainPowerOn}
            style={{ fontSize: '11px', padding: '6px' }}
          >
            -
          </button>
        </div>
      </div>
      <div className="room-status" style={{ fontSize: '11px' }}>
        {state.isOn && mainPowerOn ? `ON (${state.brightness}%)` : 'OFF'}
      </div>
    </div>
  )
}

function Room1B_Floor1_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Black Panther</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room1C_Floor1_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Captain Marvel</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room2A_Floor2_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Hulk</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room2B_Floor2_Building2({ mainPowerOn }) {
  const [state, dispatch] = useReducer(lightReducer, { isOn: false, brightness: 75 })

  return (
    <div className="room">
      <div className="room-header">
        Black Widow <span style={{ color: '#f59e0b', fontWeight: '700' }}>#</span>
      </div>
      <div className={`bulb ${state.isOn && mainPowerOn ? 'on' : 'off'}`} style={{
        opacity: mainPowerOn ? state.brightness / 100 : 0.3
      }}>
        LIGHT
      </div>
      <div style={{ display: 'grid', gap: '6px', marginBottom: '8px' }}>
        <button
          className="room-button"
          onClick={() => dispatch({ type: 'TOGGLE' })}
          disabled={!mainPowerOn}
          style={{ fontSize: '12px', padding: '8px' }}
        >
          Toggle
        </button>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          <button
            className="room-button"
            onClick={() => dispatch({ type: 'BRIGHTNESS_UP' })}
            disabled={!mainPowerOn}
            style={{ fontSize: '11px', padding: '6px' }}
          >
            +
          </button>
          <button
            className="room-button"
            onClick={() => dispatch({ type: 'BRIGHTNESS_DOWN' })}
            disabled={!mainPowerOn}
            style={{ fontSize: '11px', padding: '6px' }}
          >
            -
          </button>
        </div>
      </div>
      <div className="room-status" style={{ fontSize: '11px' }}>
        {state.isOn && mainPowerOn ? `ON (${state.brightness}%)` : 'OFF'}
      </div>
    </div>
  )
}

function Room2C_Floor2_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Hawkeye</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room3A_Floor3_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Iron Man</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room3B_Floor3_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Captain America</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room3C_Floor3_Building2({ mainPowerOn }) {
  const [state, dispatch] = useReducer(lightReducer, { isOn: false, brightness: 75 })

  return (
    <div className="room">
      <div className="room-header">
        Thor <span style={{ color: '#f59e0b', fontWeight: '700' }}>#</span>
      </div>
      <div className={`bulb ${state.isOn && mainPowerOn ? 'on' : 'off'}`} style={{
        opacity: mainPowerOn ? state.brightness / 100 : 0.3
      }}>
        LIGHT
      </div>
      <div style={{ display: 'grid', gap: '6px', marginBottom: '8px' }}>
        <button
          className="room-button"
          onClick={() => dispatch({ type: 'TOGGLE' })}
          disabled={!mainPowerOn}
          style={{ fontSize: '12px', padding: '8px' }}
        >
          Toggle
        </button>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          <button
            className="room-button"
            onClick={() => dispatch({ type: 'BRIGHTNESS_UP' })}
            disabled={!mainPowerOn}
            style={{ fontSize: '11px', padding: '6px' }}
          >
            +
          </button>
          <button
            className="room-button"
            onClick={() => dispatch({ type: 'BRIGHTNESS_DOWN' })}
            disabled={!mainPowerOn}
            style={{ fontSize: '11px', padding: '6px' }}
          >
            -
          </button>
        </div>
      </div>
      <div className="room-status" style={{ fontSize: '11px' }}>
        {state.isOn && mainPowerOn ? `ON (${state.brightness}%)` : 'OFF'}
      </div>
    </div>
  )
}

export default Building2
