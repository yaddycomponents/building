import Floor from "../../Floor";
import BasicRoomWithReducer from "./BasicRoomWithReducer";
import MotionSensorRoomWithReducer from "./MotionSensorRoomWithReducer";

function Floor4({ mainPowerOn }) {
  return (
    <Floor
      mainPowerOn={mainPowerOn}
      floorNumber={4}
      buildingName="Building 1"
    >
      <BasicRoomWithReducer mainPowerOn={mainPowerOn} roomName="Room 4A" />
      <BasicRoomWithReducer mainPowerOn={mainPowerOn} roomName="Room 4B" />
      <MotionSensorRoomWithReducer
        mainPowerOn={mainPowerOn}
        roomName="Room 4C"
      />
    </Floor>
  );
}

export default Floor4;
