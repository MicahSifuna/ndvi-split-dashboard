import NDVIMap from "./NDVIMap";

export default function SplitMap({ setData2015, setData2025 }) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ width: "50%" }}>
        <NDVIMap
          layerName="testing_geoserver:NDVI_2015"
          setData={setData2015}
        />
      </div>

      <div style={{ width: "50%" }}>
        <NDVIMap
          layerName="testing_geoserver:NDVI_2025"
          setData={setData2025}
        />
      </div>
    </div>
  );
}
