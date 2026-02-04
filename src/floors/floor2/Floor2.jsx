import Floor from "../../Floor";
import { BuildingPowerProvider } from "../../context/BuildingPowerContext";
import BasicRoomWithContext from "./BasicRoomWithContext";
import MotionSensorRoomWithContext from "./MotionSensorRoomWithContext";

function Floor2({ mainPowerOn }) {
  return (
    <BuildingPowerProvider mainPowerOn={mainPowerOn}>
      <Floor
        mainPowerOn={mainPowerOn}
        floorNumber={2}
        buildingName="Building 1"
      >
        <BasicRoomWithContext roomName="Room 2A" />
        <MotionSensorRoomWithContext roomName="Room 2B" />
        <BasicRoomWithContext roomName="Room 2C" />
      </Floor>
    </BuildingPowerProvider>
  );
}

export default Floor2;
