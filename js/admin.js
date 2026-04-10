// ============================================================
//  BusGo — admin.js
// ============================================================

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// ---- LOGIN ----
function adminLogin() {
  const user = document.getElementById('admin-user').value.trim();
  const pass = document.getElementById('admin-pass').value.trim();
  if (user === 'admin' && pass === 'admin123') {
    document.getElementById('admin-login').classList.add('hidden');
    document.getElementById('admin-dashboard').classList.remove('hidden');
    loadDashboard();
  } else {
    alert('Invalid credentials. Try: admin / admin123');
  }
}

// ---- TABS ----
function showTab(id, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.remove('hidden');
  btn.classList.add('active');
}

// ---- LOAD DASHBOARD ----
function loadDashboard() {
  const bookings = getBookings();
  const buses    = getBuses();

  // Stats
  document.getElementById('stat-bookings').textContent = bookings.length;
  document.getElementById('stat-buses').textContent    = buses.length;
  document.getElementById('stat-cancelled').textContent = bookings.filter(b => b.status === 'cancelled').length;
  const revenue = bookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + (b.fare || 0), 0);
  document.getElementById('stat-revenue').textContent = '€' + revenue;

  loadBookingsTable(bookings);
  loadBusesTable(buses);
  loadRoutesTable();
}

// ---- BOOKINGS TABLE ----
function loadBookingsTable(bookings) {
  const tbody = document.getElementById('bookings-tbody');
  if (bookings.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:2rem">No bookings yet</td></tr>';
    return;
  }
  tbody.innerHTML = bookings.map(b => `
    <tr>
      <td><strong>${b.ref}</strong></td>
      <td>${b.passengerName}<br><span style="font-size:0.78rem;color:var(--text-muted)">${b.email}</span></td>
      <td>${b.from} → ${b.to}</td>
      <td>${formatDate(b.date)}</td>
      <td>${Array.isArray(b.seats) ? b.seats.join(', ') : b.seats}</td>
      <td>€${b.fare}</td>
      <td><span class="badge ${b.status === 'confirmed' ? 'badge-confirmed' : 'badge-cancelled'}">${b.status}</span></td>
      <td>
        ${b.status === 'confirmed'
          ? `<button class="btn btn-danger" style="padding:0.3rem 0.75rem;font-size:0.8rem" onclick="adminCancelBooking('${b.id}')">Cancel</button>`
          : '—'}
      </td>
    </tr>`).join('');
}

function adminCancelBooking(id) {
  if (!confirm('Cancel this booking?')) return;
  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.id === id);
  if (idx >= 0) { bookings[idx].status = 'cancelled'; saveBookings(bookings); }
  loadDashboard();
}

// ---- BUSES TABLE ----
function loadBusesTable(buses) {
  const tbody = document.getElementById('buses-tbody');
  tbody.innerHTML = buses.map(b => `
    <tr>
      <td><strong>${b.number}</strong></td>
      <td>${b.from} → ${b.to}</td>
      <td>${b.departure}</td>
      <td>${b.arrival}</td>
      <td>€${b.price}</td>
      <td>${b.totalSeats - b.bookedSeats.length} / ${b.totalSeats}</td>
      <td>
        <button class="btn btn-danger" style="padding:0.3rem 0.75rem;font-size:0.8rem" onclick="deleteBus('${b.id}')">Remove</button>
      </td>
    </tr>`).join('');
}

function showAddBusForm() {
  document.getElementById('add-bus-form').classList.toggle('hidden');
}

function addBus() {
  const number    = document.getElementById('bus-number').value.trim();
  const from      = document.getElementById('bus-from').value;
  const to        = document.getElementById('bus-to').value;
  const departure = document.getElementById('bus-departure').value;
  const arrival   = document.getElementById('bus-arrival').value;
  const price     = parseFloat(document.getElementById('bus-price').value);
  const seats     = parseInt(document.getElementById('bus-seats').value);

  if (!number || !from || !to || !departure || !arrival || isNaN(price) || isNaN(seats)) {
    alert('Please fill in all fields.'); return;
  }
  if (from === to) { alert('From and To cannot be the same city.'); return; }

  const newBus = {
    id: 'b' + Date.now(),
    number, from, to, departure, arrival,
    price, totalSeats: seats, bookedSeats: []
  };

  const buses = getBuses();
  buses.push(newBus);
  saveBuses(buses);

  document.getElementById('add-bus-form').classList.add('hidden');
  document.getElementById('bus-number').value = '';
  document.getElementById('bus-price').value  = '';
  loadDashboard();
  alert('Bus added successfully!');
}

function deleteBus(id) {
  if (!confirm('Remove this bus? This cannot be undone.')) return;
  const buses = getBuses().filter(b => b.id !== id);
  saveBuses(buses);
  loadDashboard();
}

// ---- ROUTES TABLE ----
function loadRoutesTable() {
  const bookings = getBookings();
  const tbody    = document.getElementById('routes-tbody');

  const routeMap = {};
  popularRoutes.forEach(r => {
    const key = `${r.from}→${r.to}`;
    routeMap[key] = { ...r, count: 0 };
  });

  bookings.filter(b => b.status === 'confirmed').forEach(b => {
    const key = `${b.from}→${b.to}`;
    if (routeMap[key]) routeMap[key].count++;
  });

  tbody.innerHTML = Object.values(routeMap).map(r => `
    <tr>
      <td><strong>${r.from} → ${r.to}</strong></td>
      <td>~${Math.round(r.price * 5)} km</td>
      <td>${r.duration}</td>
      <td>€${r.price}</td>
      <td>${r.count}</td>
    </tr>`).join('');
}
