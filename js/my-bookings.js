// ============================================================
//  BusGo — my-bookings.js
// ============================================================

let pendingCancelId = null;

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

function renderBookings(list) {
  const container = document.getElementById('bookings-list');
  if (list.length === 0) {
    container.innerHTML = '<div class="no-results">🎫 No bookings found.<br><a href="booking.html" style="color:var(--primary)">Book your first ticket!</a></div>';
    return;
  }
  container.innerHTML = list.map(b => `
    <div class="booking-item">
      <div class="booking-header">
        <div>
          <div class="booking-route">${b.from} → ${b.to}</div>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px">Ref: <strong>${b.ref}</strong></div>
        </div>
        <span class="badge ${b.status === 'confirmed' ? 'badge-confirmed' : 'badge-cancelled'}">
          ${b.status === 'confirmed' ? '✔ Confirmed' : '✕ Cancelled'}
        </span>
      </div>
      <div class="booking-meta">
        <span>📅 ${formatDate(b.date)}</span>
        <span>🕐 ${b.departure} → ${b.arrival}</span>
        <span>🚌 ${b.busNumber}</span>
        <span>💺 Seat(s): ${Array.isArray(b.seats) ? b.seats.join(', ') : b.seats}</span>
        <span>👥 ${b.passengers} passenger(s)</span>
        <span style="color:var(--success);font-weight:600">€${b.fare}</span>
      </div>
      <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.5rem">Booked on: ${formatDateTime(b.bookedOn)}</div>
      <div class="booking-actions">
        <button class="btn btn-outline" onclick="printTicket('${b.id}')">🖨️ Print</button>
        ${b.status === 'confirmed'
          ? `<button class="btn btn-danger" onclick="openCancelModal('${b.id}', '${b.ref}')">Cancel</button>`
          : ''}
      </div>
    </div>`).join('');
}

function filterBookings() {
  const query  = document.getElementById('search-booking').value.toLowerCase();
  const status = document.getElementById('filter-status').value;
  const all    = getBookings();

  const filtered = all.filter(b => {
    const matchSearch = !query
      || b.ref.toLowerCase().includes(query)
      || b.from.toLowerCase().includes(query)
      || b.to.toLowerCase().includes(query)
      || b.passengerName.toLowerCase().includes(query);
    const matchStatus = status === 'all' || b.status === status;
    return matchSearch && matchStatus;
  });

  renderBookings(filtered);
}

function openCancelModal(id, ref) {
  pendingCancelId = id;
  document.getElementById('cancel-ref').textContent = ref;
  document.getElementById('cancel-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('cancel-modal').classList.add('hidden');
  pendingCancelId = null;
}

function confirmCancel() {
  if (!pendingCancelId) return;
  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.id === pendingCancelId);
  if (idx >= 0) {
    bookings[idx].status = 'cancelled';
    saveBookings(bookings);
  }
  closeModal();
  filterBookings();
}

function printTicket(id) {
  const booking = getBookings().find(b => b.id === id);
  if (!booking) return;
  const win = window.open('', '_blank');
  win.document.write(`
    <html><head><title>BusGo Ticket — ${booking.ref}</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 2rem; max-width: 500px; margin: auto; }
      h1 { color: #1a56db; font-size: 1.5rem; }
      .ref { font-size: 1.8rem; font-weight: bold; letter-spacing: 0.1em; border: 2px dashed #16a34a; padding: 1rem; margin: 1rem 0; text-align: center; color: #16a34a; }
      table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
      td { padding: 0.5rem; border-bottom: 1px solid #e2e8f0; font-size: 0.9rem; }
      td:first-child { color: #64748b; font-weight: 600; }
      .footer { margin-top: 2rem; text-align: center; font-size: 0.8rem; color: #94a3b8; }
    </style></head><body>
    <h1>🚌 BusGo — Boarding Pass</h1>
    <div class="ref">${booking.ref}</div>
    <table>
      <tr><td>Passenger</td><td>${booking.passengerName}</td></tr>
      <tr><td>Route</td><td>${booking.from} → ${booking.to}</td></tr>
      <tr><td>Bus</td><td>${booking.busNumber}</td></tr>
      <tr><td>Date</td><td>${formatDate(booking.date)}</td></tr>
      <tr><td>Departure</td><td>${booking.departure}</td></tr>
      <tr><td>Arrival</td><td>${booking.arrival}</td></tr>
      <tr><td>Seat(s)</td><td>${Array.isArray(booking.seats) ? booking.seats.join(', ') : booking.seats}</td></tr>
      <tr><td>Passengers</td><td>${booking.passengers}</td></tr>
      <tr><td>Total Fare</td><td><strong>€${booking.fare}</strong></td></tr>
      <tr><td>Status</td><td>${booking.status.toUpperCase()}</td></tr>
      <tr><td>Email</td><td>${booking.email}</td></tr>
    </table>
    <div class="footer">Thank you for travelling with BusGo! &nbsp;|&nbsp; support@busgo.com</div>
    </body></html>`);
  win.document.close();
  win.print();
}

// Init
renderBookings(getBookings());
