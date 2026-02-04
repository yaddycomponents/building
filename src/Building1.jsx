import { useState, useEffect, useRef } from 'react'

export function Building1({ mainPowerOn }) {
  return (
    <div className={`building ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="building-header">
        <h2>🏢 Building 1</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          {mainPowerOn ? '✓ Power Available' : '✗ No Power'}
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '6px', color: '#10b981' }}>
          <span style={{ fontWeight: '700' }}>*</span> = Motion Sensor (hover to trigger)
        </p>
      </div>

      {!mainPowerOn && (
        <div className="no-power-warning">
          ⚠️ MAIN POWER OFF - All floors disabled
        </div>
      )}

      {/* FLOOR 1 - Building 1 */}
      <Floor1_Building1 mainPowerOn={mainPowerOn} />

      {/* FLOOR 2 - Building 1 */}
      <Floor2_Building1 mainPowerOn={mainPowerOn} />

      {/* FLOOR 3 - Building 1 */}
      <Floor3_Building1 mainPowerOn={mainPowerOn} />
    </div>
  )
}

function Floor1_Building1({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Floor 1 - Building 1</div>

      <div className="rooms-container">
        {/* Room 1A - Floor 1 - Building 1 */}
        <Room1A_Floor1_Building1 mainPowerOn={mainPowerOn} />

        {/* Room 1B - Floor 1 - Building 1 */}
        <Room1B_Floor1_Building1 mainPowerOn={mainPowerOn} />

        {/* Room 1C - Floor 1 - Building 1 */}
        <Room1C_Floor1_Building1 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Floor2_Building1({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Floor 2 - Building 1</div>

      <div className="rooms-container">
        {/* Room 2A - Floor 2 - Building 1 */}
        <Room2A_Floor2_Building1 mainPowerOn={mainPowerOn} />

        {/* Room 2B - Floor 2 - Building 1 */}
        <Room2B_Floor2_Building1 mainPowerOn={mainPowerOn} />

        {/* Room 2C - Floor 2 - Building 1 */}
        <Room2C_Floor2_Building1 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Floor3_Building1({ mainPowerOn }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Floor 3 - Building 1</div>

      <div className="rooms-container">
        {/* Room 3A - Floor 3 - Building 1 */}
        <Room3A_Floor3_Building1 mainPowerOn={mainPowerOn} />

        {/* Room 3B - Floor 3 - Building 1 */}
        <Room3B_Floor3_Building1 mainPowerOn={mainPowerOn} />

        {/* Room 3C - Floor 3 - Building 1 */}
        <Room3C_Floor3_Building1 mainPowerOn={mainPowerOn} />
      </div>
    </div>
  )
}

function Room1A_Floor1_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const [motionDetected, setMotionDetected] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const timerRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (motionDetected && mainPowerOn) {
      setLightOn(true)
      setCountdown(5)

      timerRef.current = setTimeout(() => {
        setLightOn(false)
        setMotionDetected(false)
        setCountdown(0)
      }, 5000)

      intervalRef.current = setInterval(() => {
        setCountdown(prev => Math.max(0, prev - 1))
      }, 1000)

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current)
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    }
  }, [motionDetected, mainPowerOn])

  const handleMouseEnter = () => {
    if (!motionDetected && !lightOn && mainPowerOn) {
      setMotionDetected(true)
    }
  }

  const handleManualToggle = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (intervalRef.current) clearInterval(intervalRef.current)
    setMotionDetected(false)
    setCountdown(0)
    setLightOn(!lightOn)
  }

  return (
    <div className="room" onMouseEnter={handleMouseEnter}>
      <div className="room-header">
        Room 1A <span style={{ color: '#10b981', fontWeight: '700' }}>*</span>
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
      {motionDetected && mainPowerOn && (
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
          👋 Motion! OFF in {countdown}s
        </div>
      )}
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

function Room1B_Floor1_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">Room 1B</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

function Room1C_Floor1_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">Room 1C</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

function Room2A_Floor2_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">Room 2A</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

function Room2B_Floor2_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const [motionDetected, setMotionDetected] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const timerRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (motionDetected && mainPowerOn) {
      setLightOn(true)
      setCountdown(5)

      timerRef.current = setTimeout(() => {
        setLightOn(false)
        setMotionDetected(false)
        setCountdown(0)
      }, 5000)

      intervalRef.current = setInterval(() => {
        setCountdown(prev => Math.max(0, prev - 1))
      }, 1000)

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current)
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    }
  }, [motionDetected, mainPowerOn])

  const handleMouseEnter = () => {
    if (!motionDetected && !lightOn && mainPowerOn) {
      setMotionDetected(true)
    }
  }

  const handleManualToggle = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (intervalRef.current) clearInterval(intervalRef.current)
    setMotionDetected(false)
    setCountdown(0)
    setLightOn(!lightOn)
  }

  return (
    <div className="room" onMouseEnter={handleMouseEnter}>
      <div className="room-header">
        Room 2B <span style={{ color: '#10b981', fontWeight: '700' }}>*</span>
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
      {motionDetected && mainPowerOn && (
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
          👋 Motion! OFF in {countdown}s
        </div>
      )}
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

function Room2C_Floor2_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">Room 2C</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

function Room3A_Floor3_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">Room 3A</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

function Room3B_Floor3_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">Room 3B</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

function Room3C_Floor3_Building1({ mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)
  const [motionDetected, setMotionDetected] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const timerRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (motionDetected && mainPowerOn) {
      setLightOn(true)
      setCountdown(5)

      timerRef.current = setTimeout(() => {
        setLightOn(false)
        setMotionDetected(false)
        setCountdown(0)
      }, 5000)

      intervalRef.current = setInterval(() => {
        setCountdown(prev => Math.max(0, prev - 1))
      }, 1000)

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current)
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    }
  }, [motionDetected, mainPowerOn])

  const handleMouseEnter = () => {
    if (!motionDetected && !lightOn && mainPowerOn) {
      setMotionDetected(true)
    }
  }

  const handleManualToggle = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (intervalRef.current) clearInterval(intervalRef.current)
    setMotionDetected(false)
    setCountdown(0)
    setLightOn(!lightOn)
  }

  return (
    <div className="room" onMouseEnter={handleMouseEnter}>
      <div className="room-header">
        Room 3C <span style={{ color: '#10b981', fontWeight: '700' }}>*</span>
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
      {motionDetected && mainPowerOn && (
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
          👋 Motion! OFF in {countdown}s
        </div>
      )}
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

export default Building1
