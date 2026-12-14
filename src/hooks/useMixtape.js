import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * Custom hook: Star-Lord's mixtape.
 *
 * Plays "Come and Get Your Love" (a 30 second clip) and stops it by itself
 * whenever `lit` turns false: his own switch, a section breaker or the main
 * breaker. The room never has to think about cleanup.
 *
 * @param {boolean} lit - Is the room's light on (and powered)?
 * @returns {{ playing: boolean, play: Function }}
 *
 * @example
 * const { playing, play } = useMixtape(lightOn && mainPowerOn)
 * // call play() inside a click handler: browsers only allow sound a click starts
 */
const SONG = '/sounds/come_get_your_love.mp3'

function useMixtape(lit) {
  // State: the UI needs to know, so changing it re-renders (equalizer, status text).
  const [playing, setPlaying] = useState(false)

  // Ref: the <audio> player must survive re-renders,
  // but creating or rewinding it should NOT re-render anything.
  const audioRef = useRef(null)

  const stop = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
    setPlaying(false)
  }, [])

  const play = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(SONG)
      audioRef.current.onended = () => setPlaying(false)
    }
    audioRef.current.currentTime = 0
    audioRef.current.play().catch(() => setPlaying(false))
    setPlaying(true)
  }

  // Light went out (any breaker on the way down): stop the tape.
  useEffect(() => {
    if (!lit) stop()
  }, [lit, stop])

  // Room removed from the page: stop the tape too.
  useEffect(() => stop, [stop])

  return { playing, play }
}

export default useMixtape
