import { createContext, useContext } from 'react'

/**
 * BuildingPowerContext
 *
 * Provides access to main power state throughout the component tree
 * without prop drilling.
 */
const BuildingPowerContext = createContext(null)

/**
 * BuildingPowerProvider Component
 *
 * Wraps components that need access to building power state.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status to provide
 * @param {React.ReactNode} props.children - Child components
 *
 * @example
 * <BuildingPowerProvider mainPowerOn={true}>
 *   <Floor>...</Floor>
 * </BuildingPowerProvider>
 */
export function BuildingPowerProvider({ mainPowerOn, children }) {
  return (
    <BuildingPowerContext.Provider value={{ mainPowerOn }}>
      {children}
    </BuildingPowerContext.Provider>
  )
}

/**
 * useBuildingPower Hook
 *
 * Custom hook to access building power state from context.
 * Must be used within a BuildingPowerProvider.
 *
 * @returns {Object} Context value containing { mainPowerOn }
 * @throws {Error} If used outside BuildingPowerProvider
 *
 * @example
 * function Room() {
 *   const { mainPowerOn } = useBuildingPower()
 *   return <div>Power: {mainPowerOn ? 'ON' : 'OFF'}</div>
 * }
 */
export function useBuildingPower() {
  const context = useContext(BuildingPowerContext)
  if (context === null) {
    throw new Error('useBuildingPower must be used within a BuildingPowerProvider')
  }
  return context
}
