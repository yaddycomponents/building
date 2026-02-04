import Floor from "../../Floor";
import BasicRoom from "./BasicRoom";
import MotionSensorRoom from "./MotionSensorRoom";

function Floor3({ mainPowerOn }) {
  return (
    <Floor
      mainPowerOn={mainPowerOn}
      floorNumber={3}
      buildingName="Building 1"
    >
      <BasicRoom mainPowerOn={mainPowerOn} roomName="Room 3A" />
      <BasicRoom mainPowerOn={mainPowerOn} roomName="Room 3B" />
      <MotionSensorRoom mainPowerOn={mainPowerOn} roomName="Room 3C" />
    </Floor>
  );
}

export default Floor3;
