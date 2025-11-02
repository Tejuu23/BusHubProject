export interface Bus {
  id: string
  number: string
  capacity: number
  type: "AC" | "Non-AC"
  status: "active" | "maintenance" | "inactive"
  lastMaintenance: string
}

export interface Route {
  id: string
  name: string
  startPoint: string
  endPoint: string
  distance: number
  estimatedTime: number
  stops: string[]
}

export interface Schedule {
  id: string
  routeId: string
  busId: string
  driverId: string
  departureTime: string
  arrivalTime: string
  date: string
  availableSeats: number
  totalSeats: number
  fare: number
}

export interface Booking {
  id: string
  scheduleId: string
  passengerName: string
  passengerEmail: string
  seatNumber: string
  bookingDate: string
  status: "confirmed" | "cancelled" | "completed"
  qrCode: string
}

export interface Driver {
  id: string
  name: string
  licenseNumber: string
  phone: string
  status: "active" | "inactive"
  assignedBusId: string
}

export const mockBuses: Bus[] = [
  {
    id: "1",
    number: "BUS-001",
    capacity: 50,
    type: "AC",
    status: "active",
    lastMaintenance: "2025-10-15",
  },
  {
    id: "2",
    number: "BUS-002",
    capacity: 45,
    type: "AC",
    status: "active",
    lastMaintenance: "2025-10-10",
  },
  {
    id: "3",
    number: "BUS-003",
    capacity: 40,
    type: "Non-AC",
    status: "maintenance",
    lastMaintenance: "2025-10-20",
  },
]

export const mockRoutes: Route[] = [
  {
    id: "1",
    name: "Route 101",
    startPoint: "City Center",
    endPoint: "Airport",
    distance: 25,
    estimatedTime: 45,
    stops: ["Central Station", "Market Square", "Highway Junction", "Airport Terminal"],
  },
  {
    id: "2",
    name: "Route 102",
    startPoint: "Downtown",
    endPoint: "University",
    distance: 15,
    estimatedTime: 30,
    stops: ["Downtown Station", "Shopping Mall", "Hospital", "University Gate"],
  },
  {
    id: "3",
    name: "Route 103",
    startPoint: "Railway Station",
    endPoint: "Bus Terminal",
    distance: 8,
    estimatedTime: 20,
    stops: ["Railway Station", "City Hall", "Bus Terminal"],
  },
]

export const mockSchedules: Schedule[] = [
  {
    id: "1",
    routeId: "1",
    busId: "1",
    driverId: "1",
    departureTime: "08:00",
    arrivalTime: "08:45",
    date: "2025-10-29",
    availableSeats: 15,
    totalSeats: 50,
    fare: 250,
  },
  {
    id: "2",
    routeId: "1",
    busId: "2",
    driverId: "2",
    departureTime: "10:00",
    arrivalTime: "10:45",
    date: "2025-10-29",
    availableSeats: 20,
    totalSeats: 45,
    fare: 250,
  },
  {
    id: "3",
    routeId: "2",
    busId: "1",
    driverId: "1",
    departureTime: "14:00",
    arrivalTime: "14:30",
    date: "2025-10-29",
    availableSeats: 30,
    totalSeats: 50,
    fare: 150,
  },
]

export const mockDrivers: Driver[] = [
  {
    id: "1",
    name: "John Smith",
    licenseNumber: "DL-2024-001",
    phone: "+1-555-0101",
    status: "active",
    assignedBusId: "1",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    licenseNumber: "DL-2024-002",
    phone: "+1-555-0102",
    status: "active",
    assignedBusId: "2",
  },
  {
    id: "3",
    name: "Mike Davis",
    licenseNumber: "DL-2024-003",
    phone: "+1-555-0103",
    status: "inactive",
    assignedBusId: "3",
  },
]
