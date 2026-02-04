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
function BuildingHeader({ buildingNumber, mainPowerOn, hasMotionSensors = false }) {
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

export default BuildingHeader
