/**
 * Building1 Reusable Components
 *
 * This file contains reusable component functions extracted from Building1.jsx
 * to enable component composition and reuse across multiple buildings.
 *
 * Components:
 * - BasicRoom: Simple toggle light room
 * - MotionSensorRoom: Room with motion detection and auto-off timer
 * - Floor: Floor container with room composition
 * - BuildingHeader: Building header with power status and legend
 */

import { useState, useEffect, useRef } from 'react'

// ============================================
// BASIC ROOM COMPONENT
// ============================================

/**
 * BasicRoom Component
 *
 * A simple room with a toggle light switch.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status
 * @param {string} props.roomName - Display name for the room (e.g., "Room 1B")
 *
 * @example
 * <BasicRoom mainPowerOn={true} roomName="Room 1B" />
 */
export function BasicRoom({ mainPowerOn, roomName }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">{roomName}</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={() => setLightOn(!lightOn)}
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

// ============================================
// MOTION SENSOR ROOM COMPONENT
// ============================================

/**
 * MotionSensorRoom Component
 *
 * A room with motion detection capability that automatically turns off
 * the light after a specified delay. Supports manual toggle that cancels
 * any active motion timers.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status
 * @param {string} props.roomName - Display name for the room (e.g., "Room 1A")
 * @param {number} [props.autoOffDelay=5] - Seconds before auto-off (default: 5)
 *
 * @example
 * <MotionSensorRoom mainPowerOn={true} roomName="Room 1A" autoOffDelay={5} />
 */
export function MotionSensorRoom({ mainPowerOn, roomName, autoOffDelay = 5 }) {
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

  return (
    <div className="room" onMouseEnter={handleMouseEnter}>
      <div className="room-header">
        {roomName} <span style={{ color: '#10b981', fontWeight: '700' }}>*</span>
      </div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>
        LIGHT
      </div>
      <button
        className="room-button"
        onClick={handleManualToggle}
        disabled={!mainPowerOn}
      >
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      {motionDetected && mainPowerOn && (
        <div style={{
          marginTop: '8px',
          padding: '6px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid #10b981',
          borderRadius: '6px',
          fontSize: '11px',
          color: '#059669',
          fontWeight: '600'
        }}>
          👋 Motion! OFF in {countdown}s
        </div>
      )}
      <div className="room-status">
        {lightOn && mainPowerOn ? '✓ Light ON' : '○ Light OFF'}
      </div>
    </div>
  )
}

// ============================================
// FLOOR COMPONENT
// ============================================

/**
 * Floor Component
 *
 * A floor container that holds room components using children composition.
 *
 * @param {Object} props
 * @param {boolean} props.mainPowerOn - Main power status
 * @param {number} props.floorNumber - Floor number (e.g., 1, 2, 3)
 * @param {string} props.buildingName - Building name for header (e.g., "Building 1")
 * @param {React.ReactNode} props.children - Room components to render
 *
 * @example
 * <Floor mainPowerOn={true} floorNumber={1} buildingName="Building 1">
 *   <MotionSensorRoom mainPowerOn={true} roomName="Room 1A" />
 *   <BasicRoom mainPowerOn={true} roomName="Room 1B" />
 *   <BasicRoom mainPowerOn={true} roomName="Room 1C" />
 * </Floor>
 */
export function Floor({ mainPowerOn, floorNumber, buildingName, children }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Floor {floorNumber} - {buildingName}</div>

      <div className="rooms-container">
        {children}
      </div>
    </div>
  )
}

// ============================================
// BUILDING HEADER COMPONENT
// ============================================

/**
 * BuildingHeader Component
 *
 * Header for a building showing building number, power status, and optional
 * motion sensor legend.
 *
 * @param {Object} props
 * @param {number} props.buildingNumber - Building number for display
 * @param {boolean} props.mainPowerOn - Power status
 * @param {boolean} [props.hasMotionSensors=false] - Show motion sensor legend
 *
 * @example
 * <BuildingHeader buildingNumber={1} mainPowerOn={true} hasMotionSensors={true} />
 */
export function BuildingHeader({ buildingNumber, mainPowerOn, hasMotionSensors = false }) {
  return (
    <>
      <div className="building-header">
        <h2>🏢 Building {buildingNumber}</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          {mainPowerOn ? '✓ Power Available' : '✗ No Power'}
        </p>
        {hasMotionSensors && (
          <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '6px', color: '#10b981' }}>
            <span style={{ fontWeight: '700' }}>*</span> = Motion Sensor (hover to trigger)
          </p>
        )}
      </div>

      {!mainPowerOn && (
        <div className="no-power-warning">
          ⚠️ MAIN POWER OFF - All floors disabled
        </div>
      )}
    </>
  )
}
