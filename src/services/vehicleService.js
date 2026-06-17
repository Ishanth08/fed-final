// Service Layer — handles all data operations (simulated API with localStorage)

const STORAGE_KEY = "vms_vehicles";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const defaultVehicles = [
  { id: 1, make: "Toyota", model: "Camry", year: 2022, status: "Available", fuel: "Petrol", plate: "TS01AB1234" },
  { id: 2, make: "Honda", model: "City", year: 2021, status: "In Service", fuel: "Diesel", plate: "TS02CD5678" },
  { id: 3, make: "Maruti", model: "Swift", year: 2023, status: "Available", fuel: "Petrol", plate: "TS03EF9012" },
  { id: 4, make: "Hyundai", model: "Creta", year: 2020, status: "Unavailable", fuel: "Diesel", plate: "TS04GH3456" },
];

function getStored() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : defaultVehicles;
}

function saveStored(vehicles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles));
}

export async function fetchVehicles() {
  await delay(600); // simulates network — shows skeleton UI
  return getStored();
}

export async function addVehicle(vehicle) {
  await delay(300);
  const vehicles = getStored();
  const newVehicle = { ...vehicle, id: Date.now() };
  saveStored([...vehicles, newVehicle]);
  return newVehicle;
}

export async function updateVehicle(id, data) {
  await delay(300);
  const vehicles = getStored();
  const updated = vehicles.map((v) => (v.id === id ? { ...v, ...data } : v));
  saveStored(updated);
  return updated.find((v) => v.id === id);
}

export async function deleteVehicle(id) {
  await delay(300);
  const vehicles = getStored();
  saveStored(vehicles.filter((v) => v.id !== id));
  return id;
}
