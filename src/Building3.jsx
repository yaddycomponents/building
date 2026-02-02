import { useState, useRef } from 'react'

function Building3({ mainPowerOn }) {
  return (
    <div className={`building ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="building-header">
        <h2>🏢 Building 3</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          {mainPowerOn ? '✓ Power Available' : '✗ No Power'}
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '6px', color: '#8b5cf6' }}>
          <span style={{ fontWeight: '700' }}>^</span> = Direct DOM Access (useRef)
        </p>
      </div>

      {!mainPowerOn && (
        <div className="no-power-warning">
          ⚠️ MAIN POWER OFF - All floors disabled
        </div>
      )}

      <Floor1_Building3 mainPowerOn={mainPowerOn} />
      <Floor2_Building3 mainPowerOn={mainPowerOn} />
      <Floor3_Building3 mainPowerOn={mainPowerOn} />
    </div>
  )
}

function Floor1_Building3({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Floor 1 - Building 3</div>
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
      <div className="floor-header">Floor 2 - Building 3</div>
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
      <div className="floor-header">Floor 3 - Building 3</div>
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
        Room 1A <span style={{ color: '#8b5cf6', fontWeight: '700' }}>^</span>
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
        📏 Measure Bulb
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
        💡 ref.current.getBoundingClientRect()
      </div>
    </div>
  )
}

function Room1B_Floor1_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Room 1B</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
    </div>
  )
}

function Room1C_Floor1_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Room 1C</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
    </div>
  )
}

function Room2A_Floor2_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Room 2A</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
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
        Room 2B <span style={{ color: '#8b5cf6', fontWeight: '700' }}>^</span>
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
            🟡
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
            🔴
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
            🔵
          </button>
        </div>
      )}
      <div style={{ fontSize: '9px', color: '#8b5cf6', fontWeight: '600' }}>
        💡 ref.current.style.background = color
      </div>
    </div>
  )
}

function Room2C_Floor2_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Room 2C</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
    </div>
  )
}

function Room3A_Floor3_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Room 3A</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
    </div>
  )
}

function Room3B_Floor3_Building3({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  return (
    <div className="room">
      <div className="room-header">Room 3B</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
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
        Room 3C <span style={{ color: '#8b5cf6', fontWeight: '700' }}>^</span>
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
        📍 Scroll Here
      </button>
      <div style={{ fontSize: '9px', color: '#8b5cf6', marginTop: '6px', fontWeight: '600' }}>
        💡 ref.current.scrollIntoView()
      </div>
      <div className="room-status" style={{ fontSize: '11px' }}>
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

export default Building3
