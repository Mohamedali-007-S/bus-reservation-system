// ============================================================
//  BusGo — Central Data Store (uses localStorage for persistence)
// ============================================================

// ---- POPULAR ROUTES ----
const popularRoutes = [
  { from: 'Amsterdam',  to: 'Rotterdam',  duration: '1h 15m', price: 12 },
  { from: 'Rotterdam',  to: 'The Hague',  duration: '0h 30m', price: 6  },
  { from: 'Amsterdam',  to: 'Utrecht',    duration: '0h 45m', price: 9  },
  { from: 'Utrecht',    to: 'Eindhoven',  duration: '1h 00m', price: 11 },
  { from: 'Amsterdam',  to: 'Groningen',  duration: '2h 30m', price: 22 },
  { from: 'The Hague',  to: 'Eindhoven',  duration: '1h 45m', price: 16 },
];

// ---- SAMPLE BUSES ----
function getDefaultBuses() {
  return [
    { id: 'b1', number: 'BG-101', from: 'Amsterdam',  to: 'Rotterdam',  departure: '07:00', arrival: '08:15', price: 12, totalSeats: 40, bookedSeats: [3,7,12,15,20,33] },
    { id: 'b2', number: 'BG-102', from: 'Amsterdam',  to: 'Rotterdam',  departure: '10:00', arrival: '11:15', price: 12, totalSeats: 40, bookedSeats: [1,2,5,18,22] },
    { id: 'b3', number: 'BG-103', from: 'Amsterdam',  to: 'Rotterdam',  departure: '14:00', arrival: '15:15', price: 14, totalSeats: 40, bookedSeats: [10,11,25,30] },
    { id: 'b4', number: 'BG-201', from: 'Rotterdam',  to: 'The Hague',  departure: '08:00', arrival: '08:30', price: 6,  totalSeats: 32, bookedSeats: [4,8,16] },
    { id: 'b5', number: 'BG-301', from: 'Amsterdam',  to: 'Utrecht',    departure: '09:00', arrival: '09:45', price: 9,  totalSeats: 36, bookedSeats: [2,9,14,17,21] },
    { id: 'b6', number: 'BG-401', from: 'Utrecht',    to: 'Eindhoven',  departure: '11:00', arrival: '12:00', price: 11, totalSeats: 40, bookedSeats: [6,13,19,28] },
    { id: 'b7', number: 'BG-501', from: 'Amsterdam',  to: 'Groningen',  departure: '06:30', arrival: '09:00', price: 22, totalSeats: 44, bookedSeats: [1,5,8,15,22,30,36,40] },
    { id: 'b8', number: 'BG-601', from: 'The Hague',  to: 'Eindhoven',  departure: '13:00', arrival: '14:45', price: 16, totalSeats: 40, bookedSeats: [3,11,20,27] },
  ];
}

// ---- SAMPLE BOOKINGS ----
function getDefaultBookings() {
  return [
    {
      id: 'BK001', ref: 'BG-2025-001',
      passengerName: 'Jan de Vries', email: 'jan@example.com', phone: '+31 6 1234 5678',
      from: 'Amsterdam', to: 'Rotterdam', busNumber: 'BG-101',
      date: '2025-06-15', departure: '07:00', arrival: '08:15',
      seats: [5, 6], passengers: 2, fare: 24, status: 'confirmed',
      bookedOn: '2025-06-10T10:30:00'
    },
    {
      id: 'BK002', ref: 'BG-2025-002',
      passengerName: 'Sophie Bakker', email: 'sophie@example.com', phone: '+31 6 9876 5432',
      from: 'Rotterdam', to: 'The Hague', busNumber: 'BG-201',
      date: '2025-06-16', departure: '08:00', arrival: '08:30',
      seats: [9], passengers: 1, fare: 6, status: 'confirmed',
      bookedOn: '2025-06-11T14:15:00'
    },
    {
      id: 'BK003', ref: 'BG-2025-003',
      passengerName: 'Pieter Müller', email: 'pieter@example.com', phone: '+31 6 5555 6666',
      from: 'Amsterdam', to: 'Utrecht', busNumber: 'BG-301',
      date: '2025-06-12', departure: '09:00', arrival: '09:45',
      seats: [3, 4, 5], passengers: 3, fare: 27, status: 'cancelled',
      bookedOn: '2025-06-08T09:00:00'
    },
  ];
}

// ---- STORAGE HELPERS ----
function getBuses() {
  const stored = localStorage.getItem('busgo_buses');
  return stored ? JSON.parse(stored) : getDefaultBuses();
}

function saveBuses(buses) {
  localStorage.setItem('busgo_buses', JSON.stringify(buses));
}

function getBookings() {
  const stored = localStorage.getItem('busgo_bookings');
  return stored ? JSON.parse(stored) : getDefaultBookings();
}

function saveBookings(bookings) {
  localStorage.setItem('busgo_bookings', JSON.stringify(bookings));
}

function getUsers() {
  const stored = localStorage.getItem('busgo_users');
  return stored ? JSON.parse(stored) : [];
}

function saveUsers(users) {
  localStorage.setItem('busgo_users', JSON.stringify(users));
}

// ---- UTILS ----
function generateRef() {
  const n = Math.floor(Math.random() * 90000) + 10000;
  return `BG-${new Date().getFullYear()}-${n}`;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDateTime(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
