import { useVehicles } from "../context/VehicleContext";
import SkeletonCard from "../components/SkeletonCard";

export default function Analytics() {
  const { vehicles, serviceHistory, fuelLogs, maintenanceAlerts, loading } = useVehicles();

  if (loading) return <div className="page"><h1>Analytics</h1><div className="cards-grid">{[1,2,3,4].map(n=><SkeletonCard key={n}/>)}</div></div>;

  // --- Derived analytics ---
  const totalFuelCost = fuelLogs.reduce((s, f) => s + Number(f.totalCost), 0);
  const totalServiceCost = serviceHistory.reduce((s, r) => s + Number(r.cost), 0);
  const totalLiters = fuelLogs.reduce((s, f) => s + Number(f.liters), 0);

  // Fuel cost per vehicle
  const fuelByVehicle = vehicles.map((v) => {
    const logs = fuelLogs.filter((f) => f.vehicleId === v.id);
    const cost = logs.reduce((s, f) => s + Number(f.totalCost), 0);
    const liters = logs.reduce((s, f) => s + Number(f.liters), 0);
    return { name: `${v.make} ${v.model}`, cost, liters, logs: logs.length };
  });

  // Service cost per vehicle
  const serviceByVehicle = vehicles.map((v) => {
    const records = serviceHistory.filter((s) => s.vehicleId === v.id);
    const cost = records.reduce((s, r) => s + Number(r.cost), 0);
    return { name: `${v.make} ${v.model}`, cost, count: records.length };
  });

  // Service type breakdown
  const serviceTypeCounts = serviceHistory.reduce((acc, s) => {
    acc[s.type] = (acc[s.type] || 0) + 1;
    return acc;
  }, {});

  // Status distribution
  const statusCounts = {
    Available: vehicles.filter((v) => v.status === "Available").length,
    "In Service": vehicles.filter((v) => v.status === "In Service").length,
    Unavailable: vehicles.filter((v) => v.status === "Unavailable").length,
  };

  // Alert status
  const alertCounts = {
    Overdue: maintenanceAlerts.filter((a) => a.status === "Overdue").length,
    Pending: maintenanceAlerts.filter((a) => a.status === "Pending").length,
    Done: maintenanceAlerts.filter((a) => a.status === "Done").length,
  };

  const maxFuelCost = Math.max(...fuelByVehicle.map((v) => v.cost), 1);
  const maxServiceCost = Math.max(...serviceByVehicle.map((v) => v.cost), 1);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>📊 Analytics</h1>
          <p className="subtitle">Cost breakdowns, usage stats & fleet insights</p>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="stats-grid" style={{marginBottom:"32px"}}>
        {[
          { label: "Total Fuel Cost", value: `₹${totalFuelCost.toLocaleString()}`, icon: "⛽", color: "blue" },
          { label: "Total Service Cost", value: `₹${totalServiceCost.toLocaleString()}`, icon: "🔧", color: "orange" },
          { label: "Total Expenditure", value: `₹${(totalFuelCost + totalServiceCost).toLocaleString()}`, icon: "💰", color: "red" },
          { label: "Total Fuel Used", value: `${totalLiters.toFixed(1)}L`, icon: "🛢️", color: "green" },
        ].map((k) => (
          <div key={k.label} className={`stat-card ${k.color}`}>
            <span className="stat-icon">{k.icon}</span>
            <div>
              <p className="stat-value" style={{fontSize:"1.4rem"}}>{k.value}</p>
              <p className="stat-label">{k.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="analytics-grid">

        {/* Fuel Cost per Vehicle — Bar Chart */}
        <div className="analytics-panel">
          <h2>⛽ Fuel Cost per Vehicle</h2>
          <div className="bar-chart">
            {fuelByVehicle.map((v) => (
              <div key={v.name} className="bar-row">
                <span className="bar-label">{v.name}</span>
                <div className="bar-track">
                  <div className="bar-fill blue-fill" style={{width: `${(v.cost / maxFuelCost) * 100}%`}}></div>
                </div>
                <span className="bar-value">₹{v.cost.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Service Cost per Vehicle */}
        <div className="analytics-panel">
          <h2>🔧 Service Cost per Vehicle</h2>
          <div className="bar-chart">
            {serviceByVehicle.map((v) => (
              <div key={v.name} className="bar-row">
                <span className="bar-label">{v.name}</span>
                <div className="bar-track">
                  <div className="bar-fill orange-fill" style={{width: `${(v.cost / maxServiceCost) * 100}%`}}></div>
                </div>
                <span className="bar-value">₹{v.cost.toLocaleString()} ({v.count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle Status Donut */}
        <div className="analytics-panel">
          <h2>🚘 Fleet Status</h2>
          <div className="donut-chart">
            {Object.entries(statusCounts).map(([status, count]) => {
              const pct = vehicles.length ? Math.round((count / vehicles.length) * 100) : 0;
              const color = status === "Available" ? "var(--green)" : status === "In Service" ? "var(--orange)" : "var(--red)";
              return (
                <div key={status} className="donut-row">
                  <div className="donut-label">
                    <span className="donut-dot" style={{background: color}}></span>
                    <span>{status}</span>
                  </div>
                  <div className="donut-bar-track">
                    <div className="donut-bar-fill" style={{width:`${pct}%`, background: color}}></div>
                  </div>
                  <span className="donut-pct">{count} ({pct}%)</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Maintenance Alert Status */}
        <div className="analytics-panel">
          <h2>🔔 Alert Status</h2>
          <div className="donut-chart">
            {Object.entries(alertCounts).map(([status, count]) => {
              const total = maintenanceAlerts.length || 1;
              const pct = Math.round((count / total) * 100);
              const color = status === "Overdue" ? "var(--red)" : status === "Pending" ? "var(--orange)" : "var(--green)";
              return (
                <div key={status} className="donut-row">
                  <div className="donut-label">
                    <span className="donut-dot" style={{background: color}}></span>
                    <span>{status}</span>
                  </div>
                  <div className="donut-bar-track">
                    <div className="donut-bar-fill" style={{width:`${pct}%`, background: color}}></div>
                  </div>
                  <span className="donut-pct">{count} ({pct}%)</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Service Type Breakdown */}
        <div className="analytics-panel" style={{gridColumn:"1/-1"}}>
          <h2>📋 Service Type Breakdown</h2>
          <div className="service-type-grid">
            {Object.entries(serviceTypeCounts).map(([type, count]) => (
              <div key={type} className="service-type-box">
                <p className="stb-count">{count}</p>
                <p className="stb-label">{type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Per vehicle summary table */}
        <div className="analytics-panel" style={{gridColumn:"1/-1"}}>
          <h2>🗂️ Vehicle Cost Summary</h2>
          <table className="vehicle-table">
            <thead>
              <tr><th>Vehicle</th><th>Fuel Logs</th><th>Fuel Cost</th><th>Service Records</th><th>Service Cost</th><th>Total Spent</th></tr>
            </thead>
            <tbody>
              {vehicles.map((v) => {
                const fv = fuelByVehicle.find((f) => f.name === `${v.make} ${v.model}`);
                const sv = serviceByVehicle.find((s) => s.name === `${v.make} ${v.model}`);
                return (
                  <tr key={v.id}>
                    <td><strong>{v.make} {v.model}</strong><br/><small style={{color:"var(--text-muted)"}}>{v.plate}</small></td>
                    <td>{fv?.logs || 0}</td>
                    <td>₹{(fv?.cost || 0).toLocaleString()}</td>
                    <td>{sv?.count || 0}</td>
                    <td>₹{(sv?.cost || 0).toLocaleString()}</td>
                    <td><strong>₹{((fv?.cost || 0) + (sv?.cost || 0)).toLocaleString()}</strong></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
