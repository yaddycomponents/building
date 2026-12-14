import { useState, useEffect, useRef } from 'react'

/**
 * Custom hook: Groot's voice.
 *
 * Every time `lit` turns true (his switch, or power coming back after a
 * breaker), he plays the "I am Groot" clip and shows the next line in the
 * speech bubble. When `lit` turns false the bubble clears and he goes quiet.
 *
 * @param {boolean} lit - Is the room's light on (and powered)?
 * @returns {{ line: string | null }}
 *
 * @example
 * const { line } = useGrootVoice(lightOn && mainPowerOn)
 */
const CLIP = '/sounds/i_am_groot.mp3'
const LINES = ['I am Groot.', 'I am Groot!', 'I am Groot?', 'We are Groot.']

function useGrootVoice(lit) {
  // State: the bubble shows it, so it must re-render.
  const [line, setLine] = useState(null)

  // Refs: the player and which line comes next. Remembered, never shown.
  const audioRef = useRef(null)
  const turnRef = useRef(0)

  useEffect(() => {
    if (!lit) return

    const audio = audioRef.current ?? (audioRef.current = new Audio(CLIP))
    audio.currentTime = 0
    audio.play().catch(() => {})
    setLine(LINES[turnRef.current % LINES.length])
    turnRef.current += 1

    // Light off or breaker off: clear the bubble and stop mid-sentence.
    return () => {
      audio.pause()
      setLine(null)
    }
  }, [lit])

  return { line }
}

export default useGrootVoice
