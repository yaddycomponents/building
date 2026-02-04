import { useState } from 'react'

/**
 * BasicRoom Component
 *
 * A simple room with a toggle light switch.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status
 * @param {string} props.roomName - Display name for the room (e.g., "Room 1B")
 *
 * @example
 * <BasicRoom mainPowerOn={true} roomName="Room 1B" />
 */
function BasicRoom({ mainPowerOn, roomName }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">{roomName}</div>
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

export default BasicRoom
