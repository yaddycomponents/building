import useMotionLight from '../../hooks/useMotionLight'

/**
 * MotionSensorRoom Component Using Custom Hook
 *
 * A room with motion detection capability that demonstrates
 * hook-based state management using the useMotionLight custom hook.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status
 * @param {string} props.roomName - Display name for the room (e.g., "Room 1A")
 * @param {number} [props.autoOffDelay=5] - Seconds before auto-off (default: 5)
 *
 * @example
 * <MotionSensorRoomWithHook mainPowerOn={true} roomName="Room 1A" autoOffDelay={5} />
 */
function MotionSensorRoomWithHook({ mainPowerOn, roomName, autoOffDelay = 5 }) {
  const { lightOn, motionDetected, countdown, handleMouseEnter, handleManualToggle } =
    useMotionLight(mainPowerOn, autoOffDelay)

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

export default MotionSensorRoomWithHook
