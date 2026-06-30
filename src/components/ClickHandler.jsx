import { useMapEvents } from "react-leaflet";
import axios from "axios";

export default function ClickHandler({ layerName, setData }) {
  const map = useMapEvents({
    async click(e) {
      const { lat, lng } = e.latlng;

      const size = map.getSize();
      const bounds = map.getBounds();

      const bbox = [
        bounds.getWest(),
        bounds.getSouth(),
        bounds.getEast(),
        bounds.getNorth(),
      ].join(",");

      const url =
        "http://localhost:8080/geoserver/testing_geoserver/wms?" +
        new URLSearchParams({
          service: "WMS",
          version: "1.1.1",
          request: "GetFeatureInfo",
          layers: layerName,
          query_layers: layerName,
          info_format: "application/json",
          bbox,
          width: size.x,
          height: size.y,
          srs: "EPSG:4326",
          x: Math.floor(e.containerPoint.x),
          y: Math.floor(e.containerPoint.y),
        });

      try {
        const res = await axios.get(url);

        console.log(`${layerName} RAW RESPONSE:`, res);
        console.log(`${layerName} DATA:`, res.data);

        const props = res.data?.features?.[0]?.properties;

        const ndvi =
          props?.NDVI_VALUE ||
          props?.GRAY_INDEX ||
          props?.band_0 ||
          props?.value ||
          "No NDVI found";

        setData({
          lat,
          lng,
          ndvi,
        });
      } catch (err) {
        console.error("GetFeatureInfo Error:", err);
      }
    },
  });

  return null;
}
