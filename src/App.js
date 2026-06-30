import { useState } from "react";
import SplitMap from "./components/SplitMap";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [data2015, setData2015] = useState(null);
  const [data2025, setData2025] = useState(null);

  return (
    <>
      <SplitMap setData2015={setData2015} setData2025={setData2025} />

      <div style={{ display: "flex" }}>
        <Dashboard data={data2015} year={2015} theme="dashboard-2015" />

        <Dashboard data={data2025} year={2025} theme="dashboard-2025" />
      </div>
    </>
  );
}
