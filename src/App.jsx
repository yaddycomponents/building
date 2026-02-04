import { useState } from "react";
import Building1Refactor from "./building1_refactor";
import RoutingDemo from "./routing";
import Building1 from "./Building1";

// import Building2 from './Building2'
// import Building3 from './Building3'

function App() {
  const [mainPowerOn, setMainPowerOn] = useState(true);

  return (
    <div className="app">
      {/* <RoutingDemo /> */}
      <div>
        <div className="app-header">
          <h1>🏢 Building Power Management System</h1>
          <p>Control power across 3 buildings, 9 floors, and 27 rooms</p>
        </div>

        <div className="main-circuit-breaker">
          <h2>⚡ MAIN CIRCUIT BREAKER</h2>
          <p style={{ margin: "10px 0", fontSize: "14px" }}>
            Controls ALL buildings, floors, and rooms
          </p>
          <button
            className={`main-switch ${mainPowerOn ? "on" : ""}`}
            onClick={() => setMainPowerOn(!mainPowerOn)}
          >
            {mainPowerOn ? "🟢 MAIN POWER ON" : "🔴 MAIN POWER OFF"}
          </button>
        </div>

        <div className="buildings-container">
          <Building1 mainPowerOn={mainPowerOn} />
          {/* <Building1Refactor mainPowerOn={mainPowerOn} /> */}
          {/* <Building2 mainPowerOn={mainPowerOn} />
        <Building3 mainPowerOn={mainPowerOn} /> */}
        </div>

        <div className="power-meter">
          <h3>⚡ POWER CONSUMPTION MONITOR</h3>
          <div className="power-reading">
            {mainPowerOn ? "SYSTEM ACTIVE" : "SYSTEM OFFLINE"}
          </div>
          {mainPowerOn && (
            <div className="power-warning">
              ⚠️ All buildings receiving power
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
