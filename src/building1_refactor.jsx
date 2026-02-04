import BuildingHeader from "./BuildingHeader";
import Floor1 from "./floors/floor1/Floor1";
import Floor2 from "./floors/floor2/Floor2";
import Floor3 from "./floors/floor3/Floor3";
import Floor4 from "./floors/floor4/Floor4";

function Building1Refactor({ mainPowerOn }) {
  return (
    <div className={`building ${!mainPowerOn ? "no-power" : ""}`}>
      <BuildingHeader
        buildingNumber={1}
        mainPowerOn={mainPowerOn}
        hasMotionSensors={true}
      />

      {/* Floor 1 - Using Custom Hooks */}
      <Floor1 mainPowerOn={mainPowerOn} />

      {/* Floor 2 - Using Context API */}
      <Floor2 mainPowerOn={mainPowerOn} />

      {/* Floor 3 - Original Pattern (no hooks) */}
      <Floor3 mainPowerOn={mainPowerOn} />

      {/* Floor 4 - Using useReducer */}
      <Floor4 mainPowerOn={mainPowerOn} />
    </div>
  );
}

export default Building1Refactor;
