import { useState } from 'react'

/**
 * Custom hook for simple light toggle functionality
 *
 * @returns {Object} Light state and toggle function
 * @returns {boolean} return.lightOn - Current light state
 * @returns {Function} return.toggleLight - Function to toggle light
 *
 * @example
 * const { lightOn, toggleLight } = useLight()
 */
function useLight() {
  const [lightOn, setLightOn] = useState(false)

  const toggleLight = () => {
    setLightOn(!lightOn)
  }

  return { lightOn, toggleLight }
}

export default useLight
