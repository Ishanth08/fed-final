// Maintenance Alerts Service — scheduled maintenance reminders

const KEY = "vms_maintenance";
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const today = new Date();
const addDays = (d) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() + d);
  return dt.toISOString().split("T")[0];
};

const defaultAlerts = [
  { id: 1, vehicleId: 1, title: "Oil Change Due", description: "Engine oil change every 5000 km", dueDate: addDays(5), dueMileage: 50000, priority: "High", status: "Pending" },
  { id: 2, vehicleId: 2, title: "Tyre Replacement", description: "Front tyres worn out, needs replacement", dueDate: addDays(-2), dueMileage: 35000, priority: "High", status: "Overdue" },
  { id: 3, vehicleId: 3, title: "Air Filter Clean", description: "Air filter cleaning scheduled", dueDate: addDays(15), dueMileage: 20000, priority: "Medium", status: "Pending" },
  { id: 4, vehicleId: 4, title: "Battery Check", description: "Battery voltage drop detected", dueDate: addDays(-5), dueMileage: 65000, priority: "High", status: "Overdue" },
  { id: 5, vehicleId: 1, title: "Brake Fluid Top-up", description: "Brake fluid level low", dueDate: addDays(30), dueMileage: 52000, priority: "Medium", status: "Pending" },
  { id: 6, vehicleId: 3, title: "Annual Insurance Renewal", description: "Vehicle insurance expires soon", dueDate: addDays(10), dueMileage: null, priority: "High", status: "Pending" },
];

function getAll() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : defaultAlerts;
}
function saveAll(alerts) {
  localStorage.setItem(KEY, JSON.stringify(alerts));
}

export async function fetchMaintenanceAlerts() {
  await delay(400);
  return getAll();
}

export async function addMaintenanceAlert(alert) {
  await delay(300);
  const all = getAll();
  const newAlert = { ...alert, id: Date.now() };
  saveAll([...all, newAlert]);
  return newAlert;
}

export async function updateAlertStatus(id, status) {
  await delay(300);
  const all = getAll().map((a) => (a.id === id ? { ...a, status } : a));
  saveAll(all);
  return all.find((a) => a.id === id);
}

export async function deleteMaintenanceAlert(id) {
  await delay(300);
  saveAll(getAll().filter((a) => a.id !== id));
  return id;
}
