import { MapContainer, TileLayer, WMSTileLayer } from "react-leaflet";
import ClickHandler from "./ClickHandler";
import "leaflet/dist/leaflet.css";

export default function NDVIMap({ layerName, setData }) {
  return (
    <MapContainer
      center={[-4.0435, 39.6682]}
      zoom={11}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <WMSTileLayer
        url="http://localhost:8080/geoserver/testing_geoserver/wms"
        layers={layerName}
        format="image/png"
        transparent={true}
      />

      <ClickHandler layerName={layerName} setData={setData} />
    </MapContainer>
  );
}
