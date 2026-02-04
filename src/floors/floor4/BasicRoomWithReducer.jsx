import { useReducer } from 'react'

/**
 * Reducer function for BasicRoom state management
 * @param {Object} state - Current state
 * @param {Object} action - Action object with type
 * @returns {Object} New state
 */
function basicRoomReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_LIGHT':
      return { ...state, lightOn: !state.lightOn }
    default:
      return state
  }
}

/**
 * BasicRoomWithReducer Component
 *
 * A simple room with a toggle light switch using useReducer for state management.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status
 * @param {string} props.roomName - Display name for the room (e.g., "Room 4A")
 *
 * @example
 * <BasicRoomWithReducer mainPowerOn={true} roomName="Room 4A" />
 */
function BasicRoomWithReducer({ mainPowerOn, roomName }) {
  const [state, dispatch] = useReducer(basicRoomReducer, { lightOn: false })

  return (
    <div className="room">
      <div className="room-header">{roomName}</div>
      <div className={`bulb ${state.lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => dispatch({ type: 'TOGGLE_LIGHT' })}
        disabled={!mainPowerOn}
      >
        {state.lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <div className="room-status">
        {state.lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

export default BasicRoomWithReducer
