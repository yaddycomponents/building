import { createContext, useContext, useReducer, useEffect } from 'react'

/**
 * Global state: Doctor Doom.
 *
 * Compare with mainPowerOn. That value is passed by hand:
 *   App -> Building -> Floor -> Room   (prop drilling)
 *
 * Doom's state lives here instead, in a Context. Any component anywhere in
 * the tree calls useDoom() and gets it directly, no props in between:
 *   - the 5 hero rooms ask "have I been collected?"
 *   - Iron Man's room calls defeat()
 *   - the Doom panel and the App read the list and whether he's inside
 */

// Who Doom collects, in order. Every 2 seconds he takes the next one.
export const DOOM_TARGETS = ['Hulk', 'Doctor Strange', 'Spider-Man', 'Scarlet Witch', 'Franklin Richards']

const initialState = {
  inside: false,   // is Doom in the tower?
  collected: [],   // heroes he has taken so far
  defeated: false, // was he just thrown out? (plays the "thrown out" animation)
}

// useReducer: every way Doom's state can change, in one place.
function doomReducer(state, action) {
  switch (action.type) {
    case 'ENTER':
      return { inside: true, collected: [], defeated: false }
    case 'COLLECT': {
      const next = DOOM_TARGETS.find(hero => !state.collected.includes(hero))
      return next ? { ...state, collected: [...state.collected, next] } : state
    }
    case 'DEFEAT':
      return { inside: false, collected: [], defeated: true }
    default:
      return state
  }
}

const DoomContext = createContext(null)

export function DoomProvider({ children }) {
  const [state, dispatch] = useReducer(doomReducer, initialState)

  // While Doom is inside, a timer collects one hero every 2 seconds.
  // Cleanup stops the timer the moment he's defeated.
  useEffect(() => {
    if (!state.inside) return
    const timer = setInterval(() => dispatch({ type: 'COLLECT' }), 2000)
    return () => clearInterval(timer)
  }, [state.inside])

  const value = {
    ...state,
    enter: () => dispatch({ type: 'ENTER' }),
    defeat: () => dispatch({ type: 'DEFEAT' }),
    isCollected: (hero) => state.collected.includes(hero),
  }

  return <DoomContext.Provider value={value}>{children}</DoomContext.Provider>
}

// The custom hook every component uses. This is the hook that defeats Doom:
//   const { defeat } = useDoom()
export function useDoom() {
  const doom = useContext(DoomContext)
  if (!doom) throw new Error('useDoom must be used inside <DoomProvider>')
  return doom
}

// What a room shows once Doom has taken its hero.
export function TakenRoom({ name }) {
  return (
    <div className="room taken-room">
      <div className="room-header">{name}</div>
      <div className="bulb taken">LIGHT</div>
      <div className="room-status">Taken by Doom</div>
    </div>
  )
}
