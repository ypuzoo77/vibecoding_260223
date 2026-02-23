export interface Vehicle {
  id: string
  name: string
  model: string
  licensePlate: string
  soc: number
  soh: number
  status: "charging" | "driving" | "idle" | "maintenance"
  range: number
  lastUpdated: string
  odometer: number
  driver: string
}

export interface DrivingRecord {
  id: string
  vehicleId: string
  vehicleName: string
  driver: string
  date: string
  startTime: string
  endTime: string
  distance: number
  energyUsed: number
  avgSpeed: number
  efficiency: number
}

export interface SOCDataPoint {
  time: string
  vehicle1: number
  vehicle2: number
  vehicle3: number
}

export const vehicles: Vehicle[] = [
  {
    id: "ev-001",
    name: "Fleet Alpha-01",
    model: "Tesla Model 3",
    licensePlate: "EV-1024",
    soc: 87,
    soh: 96,
    status: "driving",
    range: 285,
    lastUpdated: "2 min ago",
    odometer: 34521,
    driver: "Alex Rivera",
  },
  {
    id: "ev-002",
    name: "Fleet Alpha-02",
    model: "BYD Atto 3",
    licensePlate: "EV-1037",
    soc: 42,
    soh: 91,
    status: "charging",
    range: 138,
    lastUpdated: "Just now",
    odometer: 58210,
    driver: "Jordan Lee",
  },
  {
    id: "ev-003",
    name: "Fleet Beta-01",
    model: "Rivian R1T",
    licensePlate: "EV-2011",
    soc: 95,
    soh: 99,
    status: "idle",
    range: 310,
    lastUpdated: "15 min ago",
    odometer: 12340,
    driver: "Sam Chen",
  },
  {
    id: "ev-004",
    name: "Fleet Beta-02",
    model: "Ford F-150 Lightning",
    licensePlate: "EV-2025",
    soc: 18,
    soh: 84,
    status: "maintenance",
    range: 52,
    lastUpdated: "1 hr ago",
    odometer: 87654,
    driver: "Morgan Wells",
  },
  {
    id: "ev-005",
    name: "Fleet Gamma-01",
    model: "Hyundai Ioniq 5",
    licensePlate: "EV-3008",
    soc: 63,
    soh: 93,
    status: "driving",
    range: 198,
    lastUpdated: "5 min ago",
    odometer: 45632,
    driver: "Casey Brooks",
  },
  {
    id: "ev-006",
    name: "Fleet Gamma-02",
    model: "Mercedes EQS",
    licensePlate: "EV-3019",
    soc: 74,
    soh: 97,
    status: "idle",
    range: 262,
    lastUpdated: "30 min ago",
    odometer: 21098,
    driver: "Taylor Kim",
  },
]

export const socHistory: SOCDataPoint[] = [
  { time: "00:00", vehicle1: 92, vehicle2: 78, vehicle3: 65 },
  { time: "02:00", vehicle1: 88, vehicle2: 74, vehicle3: 58 },
  { time: "04:00", vehicle1: 85, vehicle2: 68, vehicle3: 50 },
  { time: "06:00", vehicle1: 80, vehicle2: 62, vehicle3: 42 },
  { time: "08:00", vehicle1: 72, vehicle2: 55, vehicle3: 35 },
  { time: "10:00", vehicle1: 65, vehicle2: 48, vehicle3: 28 },
  { time: "12:00", vehicle1: 58, vehicle2: 42, vehicle3: 45 },
  { time: "14:00", vehicle1: 50, vehicle2: 55, vehicle3: 62 },
  { time: "16:00", vehicle1: 68, vehicle2: 70, vehicle3: 78 },
  { time: "18:00", vehicle1: 82, vehicle2: 82, vehicle3: 88 },
  { time: "20:00", vehicle1: 90, vehicle2: 88, vehicle3: 92 },
  { time: "22:00", vehicle1: 87, vehicle2: 85, vehicle3: 95 },
]

export const drivingHistory: DrivingRecord[] = [
  {
    id: "dr-001",
    vehicleId: "ev-001",
    vehicleName: "Fleet Alpha-01",
    driver: "Alex Rivera",
    date: "2026-02-23",
    startTime: "08:15",
    endTime: "11:42",
    distance: 127.3,
    energyUsed: 28.4,
    avgSpeed: 62,
    efficiency: 4.48,
  },
  {
    id: "dr-002",
    vehicleId: "ev-005",
    vehicleName: "Fleet Gamma-01",
    driver: "Casey Brooks",
    date: "2026-02-23",
    startTime: "07:30",
    endTime: "09:15",
    distance: 82.1,
    energyUsed: 18.6,
    avgSpeed: 47,
    efficiency: 4.41,
  },
  {
    id: "dr-003",
    vehicleId: "ev-002",
    vehicleName: "Fleet Alpha-02",
    driver: "Jordan Lee",
    date: "2026-02-22",
    startTime: "14:00",
    endTime: "18:30",
    distance: 195.8,
    energyUsed: 45.2,
    avgSpeed: 55,
    efficiency: 4.33,
  },
  {
    id: "dr-004",
    vehicleId: "ev-003",
    vehicleName: "Fleet Beta-01",
    driver: "Sam Chen",
    date: "2026-02-22",
    startTime: "09:00",
    endTime: "10:45",
    distance: 64.5,
    energyUsed: 13.8,
    avgSpeed: 38,
    efficiency: 4.67,
  },
  {
    id: "dr-005",
    vehicleId: "ev-006",
    vehicleName: "Fleet Gamma-02",
    driver: "Taylor Kim",
    date: "2026-02-21",
    startTime: "06:45",
    endTime: "12:20",
    distance: 245.6,
    energyUsed: 52.1,
    avgSpeed: 58,
    efficiency: 4.71,
  },
  {
    id: "dr-006",
    vehicleId: "ev-004",
    vehicleName: "Fleet Beta-02",
    driver: "Morgan Wells",
    date: "2026-02-21",
    startTime: "13:15",
    endTime: "16:00",
    distance: 112.4,
    energyUsed: 29.8,
    avgSpeed: 41,
    efficiency: 3.77,
  },
  {
    id: "dr-007",
    vehicleId: "ev-001",
    vehicleName: "Fleet Alpha-01",
    driver: "Alex Rivera",
    date: "2026-02-20",
    startTime: "07:00",
    endTime: "15:30",
    distance: 312.2,
    energyUsed: 68.4,
    avgSpeed: 52,
    efficiency: 4.56,
  },
]
