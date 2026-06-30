import "../components/Dashboard.css";

export default function Dashboard({
  data,
  year,
  theme,
}) {
  return (
    <div className={`dashboard ${theme}`}>
      <div className="dashboard-header">
        <h3>NDVI Analysis {year}</h3>
      </div>

      {!data ? (
        <div className="no-data">
          Click anywhere on the map to view NDVI information
        </div>
      ) : (
        <div className="dashboard-content">
          <div className="info-row">
            <span className="label">Latitude</span>
            <span className="value">
              {Number(data.lat).toFixed(6)}
            </span>
          </div>

          <div className="info-row">
            <span className="label">Longitude</span>
            <span className="value">
              {Number(data.lng).toFixed(6)}
            </span>
          </div>

          <div className="info-row ndvi-row">
            <span className="label">NDVI Value</span>
            <span className="value ndvi-value">
              {Number(data.ndvi).toFixed(3)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}