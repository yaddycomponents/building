import { useState, useEffect, useRef } from 'react'

/**
 * Custom hook for motion-sensor light with auto-off timer
 *
 * @param {boolean} mainPowerOn - Main power status
 * @param {number} autoOffDelay - Seconds before auto-off (default: 5)
 * @returns {Object} Motion light state and handlers
 * @returns {boolean} return.lightOn - Current light state
 * @returns {boolean} return.motionDetected - Whether motion is detected
 * @returns {number} return.countdown - Seconds remaining before auto-off
 * @returns {Function} return.handleMouseEnter - Handler for motion detection
 * @returns {Function} return.handleManualToggle - Handler for manual toggle
 *
 * @example
 * const { lightOn, motionDetected, countdown, handleMouseEnter, handleManualToggle } =
 *   useMotionLight(mainPowerOn, 5)
 */
function useMotionLight(mainPowerOn, autoOffDelay = 5) {
  const [lightOn, setLightOn] = useState(false)
  const [motionDetected, setMotionDetected] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const timerRef = useRef(null)
  const intervalRef = useRef(null)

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

  return {
    lightOn,
    motionDetected,
    countdown,
    handleMouseEnter,
    handleManualToggle
  }
}

export default useMotionLight
