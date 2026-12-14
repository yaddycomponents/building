import { useState, useRef } from 'react'
import useMixtape from './hooks/useMixtape'
import useGrootVoice from './hooks/useGrootVoice'
import Sparks from './Sparks'

function Building3({ mainPowerOn, buildingPowerOn, onToggleBuilding }) {
  // Power reaches this building's rooms only if the main breaker
  // AND this building's own breaker are both on.
  const powerOn = mainPowerOn && buildingPowerOn

  return (
    <div className={`building ${!powerOn ? 'no-power' : ''}`}>
      <div className="building-header">
        <h2>Cosmic Avengers</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          {powerOn ? 'Power Available' : 'No Power'}
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '6px', color: '#8b5cf6' }}>
          <span style={{ fontWeight: '700' }}>^</span> = Direct DOM Access (useRef)
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '2px', color: '#f0a35e' }}>
          <span style={{ fontWeight: '700' }}>~</span> = Custom hook (sound)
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
        <div className="no-power-warning">SECTION BREAKER OFF - Only Cosmic Avengers is dark</div>
      ) : null}

      <Floor1_Building3 mainPowerOn={powerOn} />
      <Floor2_Building3 mainPowerOn={powerOn} />
      <Floor3_Building3 mainPowerOn={powerOn} />
    </div>
  )
}

function Floor1_Building3({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Level 1</div>
      <div className="rooms-container">
        <Room1A_Floor1_Building3 mainPowerOn={mainPowerOn} />
        <Room1B_Floor1_Building3 mainPowerOn={mainPowerOn} />
        <Room1C_Floor1_Building3 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Floor2_Building3({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Level 2</div>
      <div className="rooms-container">
        <Room2A_Floor2_Building3 mainPowerOn={mainPowerOn} />
        <Room2B_Floor2_Building3 mainPowerOn={mainPowerOn} />
        <Room2C_Floor2_Building3 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Floor3_Building3({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Level 3</div>
      <div className="rooms-container">
        <Room3A_Floor3_Building3 mainPowerOn={mainPowerOn} />
        <Room3B_Floor3_Building3 mainPowerOn={mainPowerOn} />
        <Room3C_Floor3_Building3 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Room1A_Floor1_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const [size, setSize] = useState(null)
  const bulbRef = useRef(null)

  const measureBulb = () => {
    if (bulbRef.current) {
      const rect = bulbRef.current.getBoundingClientRect()
      setSize({
        width: Math.round(rect.width),
        height: Math.round(rect.height)
      })
    }
  }

  return (
    <div className="room">
      <div className="room-header">
        Drax <span style={{ color: '#8b5cf6', fontWeight: '700' }}>^</span>
      </div>
      <div
        ref={bulbRef}
        className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}
      >
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
        style={{ fontSize: '12px', padding: '8px', marginBottom: '6px' }}
      >
        Turn {lightOn ? 'OFF' : 'ON'}
      </button>
      <button
        onClick={measureBulb}
        disabled={!mainPowerOn}
        style={{
          width: '100%',
          padding: '8px',
          fontSize: '11px',
          background: '#8b5cf6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: '600'
        }}
      >
        Measure Bulb
      </button>
      {size && (
        <div style={{
          marginTop: '6px',
          padding: '6px',
          background: 'rgba(139, 92, 246, 0.1)',
          border: '1px solid #8b5cf6',
          borderRadius: '6px',
          fontSize: '10px',
          color: '#6d28d9',
          fontWeight: '600',
          textAlign: 'center'
        }}>
          {size.width}px × {size.height}px
        </div>
      )}
      <div style={{ fontSize: '9px', color: '#8b5cf6', marginTop: '6px', fontWeight: '600' }}>
        ref.current.getBoundingClientRect()
      </div>
    </div>
  )
}

function Room1B_Floor1_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">She-Hulk</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room1C_Floor1_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Ms. Marvel</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room2A_Floor2_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const lit = lightOn && mainPowerOn

  // Custom hook: speech and the bubble text live in useGrootVoice.
  const { line, speak } = useGrootVoice(lit)

  const handleToggle = () => {
    if (!lightOn) speak()
    setLightOn(!lightOn)
  }

  return (
    <div className="room">
      <div className="room-header">
        Groot <span style={{ color: '#f0a35e', fontWeight: '700' }}>~</span>
      </div>
      <div className={`bulb ${lit ? 'on' : 'off'}`}>
        LIGHT
        {line && <span className="groot-says">{line}</span>}
      </div>
      <button className="room-button" onClick={handleToggle} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="hook-hint">{'const { line, speak } = useGrootVoice(lit)'}</div>
      <div className="room-status">{lit ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room2B_Floor2_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const bulbRef = useRef(null)

  const changeColorDirectly = (color, textColor) => {
    if (bulbRef.current && mainPowerOn) {
      bulbRef.current.style.background = color
      bulbRef.current.style.color = textColor
    }
  }

  return (
    <div className="room">
      <div className="room-header">
        Mantis <span style={{ color: '#8b5cf6', fontWeight: '700' }}>^</span>
      </div>
      <div
        ref={bulbRef}
        className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}
      >
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
        style={{ fontSize: '12px', padding: '8px', marginBottom: '6px' }}
      >
        Turn {lightOn ? 'OFF' : 'ON'}
      </button>
      {lightOn && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px', marginBottom: '6px' }}>
          <button
            onClick={() => changeColorDirectly('#fbbf24', '#78350f')}
            style={{
              padding: '8px',
              fontSize: '16px',
              background: '#fbbf24',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
            disabled={!mainPowerOn}
          >
            
          </button>
          <button
            onClick={() => changeColorDirectly('#ef4444', '#fff')}
            style={{
              padding: '8px',
              fontSize: '16px',
              background: '#ef4444',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
            disabled={!mainPowerOn}
          >
            
          </button>
          <button
            onClick={() => changeColorDirectly('#3b82f6', '#fff')}
            style={{
              padding: '8px',
              fontSize: '16px',
              background: '#3b82f6',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
            disabled={!mainPowerOn}
          >
            
          </button>
        </div>
      )}
      <div style={{ fontSize: '9px', color: '#8b5cf6', fontWeight: '600' }}>
        ref.current.style.background = color
      </div>
      {/* The wrong way, on purpose: React never hears about this colour,
          so turning the light (or the main breaker) off leaves it painted. */}
      <div style={{ fontSize: '9px', color: '#f0817a', fontWeight: '600', marginTop: '4px' }}>
        Wrong way: pick a colour, turn it OFF, the colour stays
      </div>
    </div>
  )
}

// The fix for Room 2B: the colour is state, so it is computed together with
// lightOn and mainPowerOn, and disappears when either one is off.
function Room2C_Floor2_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const [color, setColor] = useState(null)

  const showColor = lightOn && mainPowerOn && color

  return (
    <div className="room">
      <div className="room-header">Nebula</div>
      <div
        className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}
        style={showColor ? { background: color } : undefined}
      >
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
        style={{ fontSize: '12px', padding: '8px', marginBottom: '6px' }}
      >
        Turn {lightOn ? 'OFF' : 'ON'}
      </button>
      {lightOn && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px', marginBottom: '6px' }}>
          {['#fbbf24', '#ef4444', '#3b82f6'].map((swatch) => (
            <button
              key={swatch}
              aria-label={`Colour ${swatch}`}
              onClick={() => setColor(swatch)}
              disabled={!mainPowerOn}
              style={{
                padding: '8px',
                background: swatch,
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
      )}
      <div style={{ fontSize: '9px', color: '#8b5cf6', fontWeight: '600' }}>
        {'style={{ background: color }}'}
      </div>
      <div style={{ fontSize: '9px', color: '#34d399', fontWeight: '600', marginTop: '4px' }}>
        Right way: colour is state, so OFF clears it
      </div>
    </div>
  )
}

function Room3A_Floor3_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const lit = lightOn && mainPowerOn

  // Custom hook: all the audio code lives in useMixtape.
  // It stops the music by itself when `lit` turns false.
  const { playing, play } = useMixtape(lit)

  const handleToggle = () => {
    if (!lightOn) play() // sound must start inside a click
    setLightOn(!lightOn)
  }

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
      <button className="room-button" onClick={handleToggle} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="hook-hint">{'const { playing, play } = useMixtape(lit)'}</div>
      <div className="room-status">{playing ? 'Now playing: Come and Get Your Love' : lit ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room3B_Floor3_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Gamora</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}</div>
    </div>
  )
}

function Room3C_Floor3_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const roomRef = useRef(null)

  const scrollToRoom = () => {
    if (roomRef.current) {
      roomRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })
    }
  }

  return (
    <div ref={roomRef} className="room">
      <div className="room-header">
        Rocket <span style={{ color: '#8b5cf6', fontWeight: '700' }}>^</span>
      </div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
        style={{ fontSize: '12px', padding: '8px', marginBottom: '6px' }}
      >
        Turn {lightOn ? 'OFF' : 'ON'}
      </button>
      <button
        onClick={scrollToRoom}
        disabled={!mainPowerOn}
        style={{
          width: '100%',
          padding: '8px',
          fontSize: '11px',
          background: '#8b5cf6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: '600'
        }}
      >
        Scroll Here
      </button>
      <div style={{ fontSize: '9px', color: '#8b5cf6', marginTop: '6px', fontWeight: '600' }}>
        ref.current.scrollIntoView()
      </div>
      <div className="room-status" style={{ fontSize: '11px' }}>
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
      </div>
    </div>
  )
}

export default Building3
