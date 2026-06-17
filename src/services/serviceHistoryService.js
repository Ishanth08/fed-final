// Service History Service — manages vehicle service records

const KEY = "vms_service_history";
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const defaultRecords = [
  { id: 1, vehicleId: 1, date: "2024-01-15", type: "Oil Change", description: "Changed engine oil and filter", cost: 1200, garage: "City Auto Service", odometer: 45000 },
  { id: 2, vehicleId: 2, date: "2024-02-20", type: "Brake Service", description: "Replaced front brake pads", cost: 3500, garage: "Honda Service Center", odometer: 32000 },
  { id: 3, vehicleId: 1, date: "2024-03-10", type: "Tyre Rotation", description: "Rotated all 4 tyres", cost: 500, garage: "City Auto Service", odometer: 47000 },
  { id: 4, vehicleId: 3, date: "2024-04-05", type: "Full Service", description: "Complete vehicle service package", cost: 5000, garage: "Maruti Authorized", odometer: 18000 },
  { id: 5, vehicleId: 4, date: "2024-05-12", type: "AC Service", description: "AC gas refill and cleaning", cost: 2200, garage: "Cool Cars Garage", odometer: 62000 },
];

function getAll() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : defaultRecords;
}
function saveAll(records) {
  localStorage.setItem(KEY, JSON.stringify(records));
}

export async function fetchServiceHistory() {
  await delay(400);
  return getAll();
}

export async function addServiceRecord(record) {
  await delay(300);
  const all = getAll();
  const newRecord = { ...record, id: Date.now() };
  saveAll([...all, newRecord]);
  return newRecord;
}

export async function deleteServiceRecord(id) {
  await delay(300);
  saveAll(getAll().filter((r) => r.id !== id));
  return id;
}
