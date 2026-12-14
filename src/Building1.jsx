import { useState, useEffect } from 'react'

export function Building1({ mainPowerOn, buildingPowerOn, onToggleBuilding }) {
  // Power reaches this building's rooms only if the main breaker
  // AND this building's own breaker are both on.
  const powerOn = mainPowerOn && buildingPowerOn

  return (
    <div className={`building ${!powerOn ? 'no-power' : ''}`}>
      <div className="building-header">
        <h2>Central Perk</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          {powerOn ? 'Power Available' : 'No Power'}
        </p>
        <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '6px', color: '#10b981' }}>
          <span style={{ fontWeight: '700' }}>*</span> = Motion Sensor (hover to trigger)
        </p>
        <button
          type="button"
          className={`building-breaker ${buildingPowerOn ? 'on' : ''}`}
          onClick={onToggleBuilding}
          aria-pressed={buildingPowerOn}
        >
          <span className="building-breaker-track"><span className="building-breaker-knob" /></span>
          B1 breaker {buildingPowerOn ? 'ON' : 'OFF'}
        </button>
      </div>

      {!mainPowerOn ? (
        <div className="no-power-warning">MAIN POWER OFF - All buildings disabled</div>
      ) : !buildingPowerOn ? (
        <div className="no-power-warning">B1 BREAKER OFF - Only this building is dark</div>
      ) : null}

      {/* FLOOR 1 - Building 1 */}
      <Floor1_Building1 mainPowerOn={powerOn} />

      {/* FLOOR 2 - Building 1 */}
      <Floor2_Building1 mainPowerOn={powerOn} />

      {/* FLOOR 3 - Building 1 */}
      <Floor3_Building1 mainPowerOn={powerOn} />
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
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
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
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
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
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
      </div>
    </div>
  )
}

function Room2B_Floor2_Building1({ mainPowerOn }) {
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
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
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
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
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
        {lightOn && mainPowerOn ? 'Light ON' : 'Light OFF'}
      </div>
    </div>
  )
}

function Room3C_Floor3_Building1({ mainPowerOn }) {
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

export default Building1
