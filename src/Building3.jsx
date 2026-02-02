import { useState } from 'react'

function Building3({ mainPowerOn }) {
  return (
    <div className={`building ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="building-header">
        <h2>🏢 Building 3</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          {mainPowerOn ? '✓ Power Available' : '✗ No Power'}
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
  return (
    <div className="room">
      <div className="room-header">Room 1A</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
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
  return (
    <div className="room">
      <div className="room-header">Room 2B</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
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
  return (
    <div className="room">
      <div className="room-header">Room 3C</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>LIGHT</div>
      <button className="room-button" onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">{lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}</div>
    </div>
  )
}

export default Building3
