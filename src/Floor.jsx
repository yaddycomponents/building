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
function Floor({ mainPowerOn, floorNumber, buildingName, children }) {
  return (
    <div className={`floor ${!mainPowerOn ? 'no-power' : ''}`}>
      <div className="floor-header">Floor {floorNumber} - {buildingName}</div>

      <div className="rooms-container">
        {children}
      </div>
    </div>
  )
}

export default Floor
