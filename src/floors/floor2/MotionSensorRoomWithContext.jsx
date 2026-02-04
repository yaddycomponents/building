import { useState, useEffect, useRef } from 'react'
import { useBuildingPower } from '../../context/BuildingPowerContext'

/**
 * MotionSensorRoomWithContext Component
 *
 * A room with motion detection capability that uses Context API
 * to access main power state. Automatically turns off the light after
 * a specified delay. Supports manual toggle that cancels any active
 * motion timers.
 *
 * @param {Object} props
 * @param {string} props.roomName - Display name for the room (e.g., "Room 2B")
 * @param {number} [props.autoOffDelay=5] - Seconds before auto-off (default: 5)
 *
 * @example
 * <BuildingPowerProvider mainPowerOn={true}>
 *   <MotionSensorRoomWithContext roomName="Room 2B" autoOffDelay={5} />
 * </BuildingPowerProvider>
 */
function MotionSensorRoomWithContext({ roomName, autoOffDelay = 5 }) {
  const [lightOn, setLightOn] = useState(false)
  const [motionDetected, setMotionDetected] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const timerRef = useRef(null)
  const intervalRef = useRef(null)
  const { mainPowerOn } = useBuildingPower()

  useEffect(() => {
    if (motionDetected && mainPowerOn) {
      setLightOn(true)
      setCountdown(autoOffDelay)

      timerRef.current = setTimeout(() => {
        setLightOn(false)
        setMotionDetected(false)
        setCountdown(0)
      }, autoOffDelay * 1000)

      intervalRef.current = setInterval(() => {
        setCountdown(prev => Math.max(0, prev - 1))
      }, 1000)

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current)
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    }
  }, [motionDetected, mainPowerOn, autoOffDelay])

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
        {roomName} <span style={{ color: '#10b981', fontWeight: '700' }}>*</span>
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

export default MotionSensorRoomWithContext
