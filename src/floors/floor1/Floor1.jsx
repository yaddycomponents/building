import Floor from "../../Floor";
import BasicRoomWithHook from "./BasicRoomWithHook";
import MotionSensorRoomWithHook from "./MotionSensorRoomWithHook";

function Floor1({ mainPowerOn }) {
  const test = ["room1", "room2"];

  return (
    <Floor
      mainPowerOn={mainPowerOn}
      floorNumber={1}
      buildingName="Building 1"
    >
      <MotionSensorRoomWithHook
        mainPowerOn={mainPowerOn}
        roomName="Room 1A"
      />
      {test.map((room) => (
        <BasicRoomWithHook
          key={room}
          mainPowerOn={mainPowerOn}
          roomName={room}
        />
      ))}
    </Floor>
  );
}

export default Floor1;
