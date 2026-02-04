import { useState } from 'react'
import { useBuildingPower } from '../../context/BuildingPowerContext'

/**
 * BasicRoomWithContext Component
 *
 * A simple room with a toggle light switch that uses Context API
 * to access main power state instead of prop drilling.
 *
 * @param {Object} props
 * @param {string} props.roomName - Display name for the room (e.g., "Room 2A")
 *
 * @example
 * <BuildingPowerProvider mainPowerOn={true}>
 *   <BasicRoomWithContext roomName="Room 2A" />
 * </BuildingPowerProvider>
 */
function BasicRoomWithContext({ roomName }) {
  const [lightOn, setLightOn] = useState(false)
  const { mainPowerOn } = useBuildingPower()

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

export default BasicRoomWithContext
