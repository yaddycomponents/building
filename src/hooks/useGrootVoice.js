import { useState, useEffect, useRef } from 'react'

/**
 * Custom hook: Groot's voice.
 *
 * speak() plays the "I am Groot" clip and puts a line in state for the
 * speech bubble. When `lit` turns false the bubble clears and he goes quiet.
 *
 * @param {boolean} lit - Is the room's light on (and powered)?
 * @returns {{ line: string | null, speak: Function }}
 *
 * @example
 * const { line, speak } = useGrootVoice(lightOn && mainPowerOn)
 */
const CLIP = '/sounds/i_am_groot.mp3'
const LINES = ['I am Groot.', 'I am Groot!', 'I am Groot?', 'We are Groot.']

function useGrootVoice(lit) {
  // State: the bubble shows it, so it must re-render.
  const [line, setLine] = useState(null)

  // Refs: the player and which line comes next. Remembered, never shown.
  const audioRef = useRef(null)
  const turnRef = useRef(0)

  const speak = () => {
    if (!audioRef.current) audioRef.current = new Audio(CLIP)
    audioRef.current.currentTime = 0
    audioRef.current.play().catch(() => {})
    setLine(LINES[turnRef.current % LINES.length])
    turnRef.current += 1
  }

  // Light went out: clear the bubble and stop mid-sentence.
  useEffect(() => {
    if (!lit) {
      setLine(null)
      audioRef.current?.pause()
    }
  }, [lit])

  return { line, speak }
}

export default useGrootVoice
