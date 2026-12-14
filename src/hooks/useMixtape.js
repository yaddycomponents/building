import { useState, useEffect, useRef } from 'react'

/**
 * Custom hook: Star-Lord's mixtape.
 *
 * Plays "Come and Get Your Love" (a 30 second clip) whenever `lit` is true,
 * and stops it whenever `lit` turns false. It doesn't matter what changed
 * `lit`: his own switch, a section breaker or the main breaker. When the
 * power comes back, the music comes back.
 *
 * @param {boolean} lit - Is the room's light on (and powered)?
 * @returns {{ playing: boolean }}
 *
 * @example
 * const { playing } = useMixtape(lightOn && mainPowerOn)
 */
const SONG = '/sounds/come_get_your_love.mp3'

function useMixtape(lit) {
  // State: the UI needs to know, so changing it re-renders (equalizer, status text).
  const [playing, setPlaying] = useState(false)

  // Ref: one <audio> player for the life of the room. It survives re-renders,
  // and creating or rewinding it should NOT re-render anything.
  const audioRef = useRef(null)

  useEffect(() => {
    if (!lit) return

    // Light on: start the tape from the beginning.
    const audio = audioRef.current ?? (audioRef.current = new Audio(SONG))
    audio.onended = () => setPlaying(false)
    audio.currentTime = 0
    audio.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false)) // the browser blocked it, or the file is missing

    // Cleanup runs when `lit` changes again (light off, any breaker off)
    // and when the room leaves the page: stop the tape.
    return () => {
      audio.pause()
      setPlaying(false)
    }
  }, [lit])

  return { playing }
}

export default useMixtape
