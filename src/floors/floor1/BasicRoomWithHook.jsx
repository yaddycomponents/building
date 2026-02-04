import useLight from '../../hooks/useLight'

/**
 * BasicRoom Component Using Custom Hook
 *
 * A simple room with a toggle light switch that demonstrates
 * hook-based state management using the useLight custom hook.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status
 * @param {string} props.roomName - Display name for the room (e.g., "Room 1B")
 *
 * @example
 * <BasicRoomWithHook mainPowerOn={true} roomName="Room 1B" />
 */
function BasicRoomWithHook({ mainPowerOn, roomName }) {
  const { lightOn, toggleLight } = useLight()

  return (
    <div className="room">
      <div className="room-header">{roomName}</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={toggleLight}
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

export default BasicRoomWithHook
