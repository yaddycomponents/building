import { useState, useReducer, useEffect } from 'react'
import useMixtape from './hooks/useMixtape'
import useGrootVoice from './hooks/useGrootVoice'
import { useDoom, TakenRoom } from './context/DoomContext'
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
    <div className={`building section-2 ${!powerOn ? 'no-power' : ''}`}>
      <div className="building-header">
        <h2>Avengers Prime</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          {powerOn ? 'Power Available' : 'No Power'}
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '6px', color: '#f59e0b' }}>
          <span style={{ fontWeight: '700' }}>#</span> = Advanced Controls (useReducer)
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '2px', color: '#10b981' }}>
          <span style={{ fontWeight: '700' }}>*</span> = Motion Sensor (hover to trigger)
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '2px', color: '#f0a35e' }}>
          <span style={{ fontWeight: '700' }}>~</span> = Custom hook (sound)
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '2px', color: '#5aff8a' }}>
          <span style={{ fontWeight: '700' }}>@</span> = Global state (useDoom)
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


  // Global state: has Doom collected this hero? (read with useDoom, no props)
  const { isCollected } = useDoom()
  if (isCollected('Spider-Man')) return <TakenRoom name="Spider-Man" />
  return (
    <div className="room">
      <div className="room-header">
        Spider-Man <span style={{ color: '#f59e0b', fontWeight: '700' }}>#</span> <span style={{ color: '#5aff8a', fontWeight: '700' }}>@</span>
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
  const lit = lightOn && mainPowerOn

  // Custom hook: all the audio code lives in useMixtape.
  // It plays while `lit` is true and stops when it turns false,
  // whatever changed it: this switch or any breaker above.
  const { playing } = useMixtape(lit)

  return (
    <div className="room">
      <div className="room-header">
        Star-Lord <span style={{ color: '#f0a35e', fontWeight: '700' }}>~</span>
      </div>
      <div className={`bulb ${lit ? 'on' : 'off'}`}>
        LIGHT
        {playing && (
          <span className="equalizer" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
        )}
      </div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="hook-hint">{'const { playing } = useMixtape(lit)'}</div>
      <div className="room-status">{playing ? 'Now playing: Come and Get Your Love' : lit ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room1C_Floor1_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const lit = lightOn && mainPowerOn

  // Custom hook: the voice clip and the bubble text live in useGrootVoice.
  const { line } = useGrootVoice(lit)

  return (
    <div className="room">
      <div className="room-header">
        Groot <span style={{ color: '#f0a35e', fontWeight: '700' }}>~</span>
      </div>
      <div className={`bulb ${lit ? 'on' : 'off'}`}>
        LIGHT
        {line && <span className="groot-says">{line}</span>}
      </div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="hook-hint">{'const { line } = useGrootVoice(lit)'}</div>
      <div className="room-status">{lit ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room2A_Floor2_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  // Easter egg: hovering the room casts a spell. Each new hover gets a new
  // number, and that number is the Sparks key, so the burst replays every time.
  const [casting, setCasting] = useState(false)
  const [spells, setSpells] = useState(0)

  const castSpell = () => {
    if (!mainPowerOn) return
    setCasting(true)
    setSpells(n => n + 1)
  }


  // Global state: has Doom collected this hero? (read with useDoom, no props)
  const { isCollected } = useDoom()
  if (isCollected('Doctor Strange')) return <TakenRoom name="Doctor Strange" />
  return (
    <div className="room" onMouseEnter={castSpell} onMouseLeave={() => setCasting(false)}>
      <div className="room-header">
        Doctor Strange <span style={{ color: '#5aff8a', fontWeight: '700' }}>@</span>
      </div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'} ${casting && mainPowerOn ? 'casting' : ''}`}>
        LIGHT
        <span className="sling-ring" aria-hidden="true" />
        {casting && mainPowerOn && <Sparks key={spells} tone="sparks-magic" />}
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
      </div>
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
  // When the sensor last saw movement (null = no motion right now).
  const [motionAt, setMotionAt] = useState(null)
  const [countdown, setCountdown] = useState(0)
  // After the switch is used by hand, the sensor waits until you leave the room.
  const [sensorArmed, setSensorArmed] = useState(true)

  // Each new movement restarts the effect, so the 5 second timer starts over.
  useEffect(() => {
    if (motionAt === null || !mainPowerOn) return

    setLightOn(true)
    setCountdown(5)

    const timer = setTimeout(() => {
      setLightOn(false)
      setMotionAt(null)
      setCountdown(0)
    }, 5000)

    const interval = setInterval(() => {
      setCountdown(prev => Math.max(0, prev - 1))
    }, 1000)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [motionAt, mainPowerOn])

  const handleMotion = () => {
    if (!mainPowerOn || !sensorArmed) return
    if (lightOn && motionAt === null) return // switched on by hand: leave it alone
    // Mouse moves fire many times a second; count at most one movement per second.
    if (motionAt !== null && Date.now() - motionAt < 1000) return
    setMotionAt(Date.now())
  }

  const handleManualToggle = () => {
    setMotionAt(null) // the effect's cleanup cancels the timers
    setCountdown(0)
    setSensorArmed(false)
    setLightOn(!lightOn)
  }

  return (
    <div
      className="room"
      onMouseEnter={handleMotion}
      onMouseMove={handleMotion}
      onMouseLeave={() => setSensorArmed(true)}
    >
      <div className="room-header">
        Vision <span style={{ color: '#10b981', fontWeight: '700' }}>*</span>
      </div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={handleManualToggle}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      {motionAt !== null && mainPowerOn && (
        <div style={{
          marginTop: '8px',
          padding: '6px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid #10b981',
          borderRadius: '6px',
          fontSize: '11px',
          color: '#059669',
          fontWeight: '600'
        }}>
          Motion: off in {countdown}s
        </div>
      )}
      <div className="room-status">
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
      </div>
    </div>
  )
}

function Room3A_Floor3_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  // Global state: Iron Man is 4 components deep, yet reaches Doom directly.
  // No props were passed down for this.
  const { inside, defeat } = useDoom()
  return (
    <div className="room">
      <div className="room-header">
        Iron Man <span style={{ color: '#5aff8a', fontWeight: '700' }}>@</span>
      </div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      {inside && (
        <button className="defeat-doom" onClick={defeat}>
          Defeat Doom
        </button>
      )}
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room3B_Floor3_Building2({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)

  // Global state: has Doom collected this hero? (read with useDoom, no props)
  const { isCollected } = useDoom()
  if (isCollected('Hulk')) return <TakenRoom name="Hulk" />
  return (
    <div className="room">
      <div className="room-header">
        Hulk <span style={{ color: '#5aff8a', fontWeight: '700' }}>@</span>
      </div>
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
