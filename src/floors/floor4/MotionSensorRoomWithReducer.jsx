import { useReducer, useEffect, useRef } from 'react'

/**
 * Reducer function for MotionSensorRoom state management
 * @param {Object} state - Current state
 * @param {Object} action - Action object with type and optional payload
 * @returns {Object} New state
 */
function motionSensorRoomReducer(state, action) {
  switch (action.type) {
    case 'MOTION_DETECTED':
      return {
        ...state,
        lightOn: true,
        motionDetected: true,
        countdown: action.payload.autoOffDelay
      }
    case 'UPDATE_COUNTDOWN':
      return {
        ...state,
        countdown: Math.max(0, state.countdown - 1)
      }
    case 'AUTO_OFF_COMPLETE':
      return {
        ...state,
        lightOn: false,
        motionDetected: false,
        countdown: 0
      }
    case 'MANUAL_TOGGLE':
      return {
        ...state,
        lightOn: !state.lightOn,
        motionDetected: false,
        countdown: 0
      }
    default:
      return state
  }
}

/**
 * MotionSensorRoomWithReducer Component
 *
 * A room with motion detection capability that automatically turns off
 * the light after a specified delay. Supports manual toggle that cancels
 * any active motion timers. Uses useReducer for state management.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status
 * @param {string} props.roomName - Display name for the room (e.g., "Room 4C")
 * @param {number} [props.autoOffDelay=5] - Seconds before auto-off (default: 5)
 *
 * @example
 * <MotionSensorRoomWithReducer mainPowerOn={true} roomName="Room 4C" autoOffDelay={5} />
 */
function MotionSensorRoomWithReducer({ mainPowerOn, roomName, autoOffDelay = 5 }) {
  const [state, dispatch] = useReducer(motionSensorRoomReducer, {
    lightOn: false,
    motionDetected: false,
    countdown: 0
  })
  const timerRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (state.motionDetected && mainPowerOn) {
      timerRef.current = setTimeout(() => {
        dispatch({ type: 'AUTO_OFF_COMPLETE' })
      }, autoOffDelay * 1000)

      intervalRef.current = setInterval(() => {
        dispatch({ type: 'UPDATE_COUNTDOWN' })
      }, 1000)

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current)
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    }
  }, [state.motionDetected, mainPowerOn, autoOffDelay])

  const handleMouseEnter = () => {
    if (!state.motionDetected && !state.lightOn && mainPowerOn) {
      dispatch({ type: 'MOTION_DETECTED', payload: { autoOffDelay } })
    }
  }

  const handleManualToggle = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (intervalRef.current) clearInterval(intervalRef.current)
    dispatch({ type: 'MANUAL_TOGGLE' })
  }

  return (
    <div className="room" onMouseEnter={handleMouseEnter}>
      <div className="room-header">
        {roomName} <span style={{ color: '#10b981', fontWeight: '700' }}>*</span>
      </div>
      <div className={`bulb ${state.lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={handleManualToggle}
        disabled={!mainPowerOn}
      >
        {state.lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      {state.motionDetected && mainPowerOn && (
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
          👋 Motion! OFF in {state.countdown}s
        </div>
      )}
      <div className="room-status">
        {state.lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

export default MotionSensorRoomWithReducer
