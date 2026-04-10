// ============================================================
//  BusGo — booking.js
// ============================================================

let selectedBus    = null;
let selectedSeats  = [];
let passengerCount = 1;

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// STEP 1 → STEP 2
function searchAvailableBuses() {
  const from  = document.getElementById('b-from').value;
  const to    = document.getElementById('b-to').value;
  const date  = document.getElementById('b-date').value;
  passengerCount = parseInt(document.getElementById('b-passengers').value) || 1;

  if (!from) { alert('Please select a departure city.'); return; }
  if (!to)   { alert('Please select a destination city.'); return; }
  if (from === to) { alert('Departure and destination cannot be the same.'); return; }
  if (!date) { alert('Please select a travel date.'); return; }

  const buses = getBuses().filter(b => b.from === from && b.to === to);
  const list  = document.getElementById('bus-list');

  if (buses.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:2rem">No buses found for this route. Please try a different route or date.</p>';
  } else {
    list.innerHTML = buses.map(b => {
      const avail = b.totalSeats - b.bookedSeats.length;
      return `
        <div class="bus-card" id="bus-${b.id}" onclick="selectBus('${b.id}')">
          <div>
            <div class="bus-name">${b.number}</div>
            <div style="font-size:0.8rem;color:var(--text-muted)">${b.from} → ${b.to}</div>
          </div>
          <div class="bus-info">
            <div>
              <div class="bus-time">${b.departure}</div>
              <div style="font-size:0.75rem;color:var(--text-muted)">Departure</div>
            </div>
            <div class="bus-duration">──── ${calcDuration(b.departure, b.arrival)} ────</div>
            <div>
              <div class="bus-time">${b.arrival}</div>
              <div style="font-size:0.75rem;color:var(--text-muted)">Arrival</div>
            </div>
          </div>
          <div>
            <div class="bus-price">€${b.price}</div>
            <div class="bus-seats">${avail} seats left</div>
          </div>
        </div>`;
    }).join('');
  }

  show('step2');
}

function calcDuration(dep, arr) {
  const [dh, dm] = dep.split(':').map(Number);
  const [ah, am] = arr.split(':').map(Number);
  let mins = (ah * 60 + am) - (dh * 60 + dm);
  if (mins < 0) mins += 1440;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

// STEP 2 → STEP 3
function selectBus(id) {
  document.querySelectorAll('.bus-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('bus-' + id).classList.add('selected');

  const buses = getBuses();
  selectedBus = buses.find(b => b.id === id);
  selectedSeats = [];
  renderSeats();
  show('step3');
}

function renderSeats() {
  const grid = document.getElementById('seat-grid');
  grid.innerHTML = '';
  for (let i = 1; i <= selectedBus.totalSeats; i++) {
    const col = ((i - 1) % 4) + 1;
    const div = document.createElement('div');
    div.className = 'seat';
    div.textContent = i;
    div.id = 'seat-' + i;

    // Insert aisle gap after col 2
    if (col === 3 && i > 1) {
      const prev = grid.children[grid.children.length - 1];
      if (prev && !prev.classList.contains('aisle')) {
        const aisle = document.createElement('div');
        aisle.className = 'seat aisle';
        grid.insertBefore(aisle, null);
      }
    }

    if (selectedBus.bookedSeats.includes(i)) {
      div.classList.add('booked');
      div.title = 'Already booked';
    } else {
      div.classList.add('available');
      div.onclick = () => toggleSeat(i);
    }
    grid.appendChild(div);
  }
  updateSeatInfo();
}

function toggleSeat(num) {
  const el = document.getElementById('seat-' + num);
  if (selectedSeats.includes(num)) {
    selectedSeats = selectedSeats.filter(s => s !== num);
    el.classList.remove('selected');
    el.classList.add('available');
  } else {
    if (selectedSeats.length >= passengerCount) {
      alert(`You can only select ${passengerCount} seat(s) for ${passengerCount} passenger(s).`);
      return;
    }
    selectedSeats.push(num);
    el.classList.remove('available');
    el.classList.add('selected');
  }
  updateSeatInfo();
}

function updateSeatInfo() {
  const info = document.getElementById('selected-seats-info');
  const btn  = document.getElementById('proceed-btn');
  if (selectedSeats.length === 0) {
    info.textContent = 'No seats selected';
    btn.disabled = true;
  } else {
    const total = selectedSeats.length * selectedBus.price;
    info.textContent = `Selected: Seat(s) ${selectedSeats.join(', ')} — Total: €${total}`;
    btn.disabled = selectedSeats.length < passengerCount;
  }
}

// STEP 3 → STEP 4
function goToPassengerDetails() {
  if (selectedSeats.length < passengerCount) {
    alert(`Please select ${passengerCount} seat(s).`);
    return;
  }
  const forms = document.getElementById('passenger-forms');
  forms.innerHTML = '';
  for (let i = 0; i < passengerCount; i++) {
    forms.innerHTML += `
      <div style="border:1px solid var(--border);border-radius:10px;padding:1.25rem;margin-bottom:1rem">
        <h4 style="margin-bottom:1rem;font-size:0.95rem">Passenger ${i + 1} — Seat ${selectedSeats[i]}</h4>
        <div class="form-grid">
          <div class="form-group">
            <label>First Name</label>
            <input type="text" id="p-fname-${i}" placeholder="First name" required/>
          </div>
          <div class="form-group">
            <label>Last Name</label>
            <input type="text" id="p-lname-${i}" placeholder="Last name" required/>
          </div>
          <div class="form-group">
            <label>Age</label>
            <input type="number" id="p-age-${i}" placeholder="25" min="1" max="120"/>
          </div>
          <div class="form-group">
            <label>Gender</label>
            <select id="p-gender-${i}">
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </select>
          </div>
        </div>
      </div>`;
  }
  show('step4');
}

// STEP 4 → STEP 5 (Confirm Booking)
function confirmBooking() {
  // Validate passenger details
  for (let i = 0; i < passengerCount; i++) {
    const fname = document.getElementById(`p-fname-${i}`).value.trim();
    const lname = document.getElementById(`p-lname-${i}`).value.trim();
    if (!fname || !lname) {
      alert(`Please fill in the name for Passenger ${i + 1}.`);
      return;
    }
  }

  const email = document.getElementById('contact-email').value.trim();
  const phone = document.getElementById('contact-phone').value.trim();

  if (!email) { alert('Please enter your email address.'); return; }

  // Build passenger list
  const passengers = [];
  for (let i = 0; i < passengerCount; i++) {
    passengers.push({
      name: `${document.getElementById(`p-fname-${i}`).value.trim()} ${document.getElementById(`p-lname-${i}`).value.trim()}`,
      age: document.getElementById(`p-age-${i}`).value || 'N/A',
      gender: document.getElementById(`p-gender-${i}`).value || 'N/A',
      seat: selectedSeats[i]
    });
  }

  const ref = generateRef();
  const fare = selectedSeats.length * selectedBus.price;
  const date = document.getElementById('b-date').value;

  const booking = {
    id: 'BK' + Date.now(),
    ref,
    passengerName: passengers[0].name,
    email, phone,
    from: selectedBus.from,
    to: selectedBus.to,
    busNumber: selectedBus.number,
    date,
    departure: selectedBus.departure,
    arrival: selectedBus.arrival,
    seats: selectedSeats,
    passengers: passengerCount,
    fare,
    status: 'confirmed',
    bookedOn: new Date().toISOString(),
    passengerDetails: passengers
  };

  // Save booking
  const bookings = getBookings();
  bookings.push(booking);
  saveBookings(bookings);

  // Update bus booked seats
  const buses = getBuses();
  const busIdx = buses.findIndex(b => b.id === selectedBus.id);
  if (busIdx >= 0) {
    buses[busIdx].bookedSeats = [...buses[busIdx].bookedSeats, ...selectedSeats];
    saveBuses(buses);
  }

  // Show confirmation
  document.getElementById('booking-ref').textContent = ref;
  document.getElementById('confirm-details').innerHTML = `
    <p><strong>Route:</strong> ${selectedBus.from} → ${selectedBus.to}</p>
    <p><strong>Bus:</strong> ${selectedBus.number}</p>
    <p><strong>Date:</strong> ${formatDate(date)}</p>
    <p><strong>Departure:</strong> ${selectedBus.departure} &nbsp;|&nbsp; <strong>Arrival:</strong> ${selectedBus.arrival}</p>
    <p><strong>Seats:</strong> ${selectedSeats.join(', ')}</p>
    <p><strong>Passengers:</strong> ${passengerCount}</p>
    <p><strong>Total Fare:</strong> <span style="color:var(--success);font-weight:700">€${fare}</span></p>
    <p><strong>Email:</strong> ${email}</p>
  `;

  show('step5');
}

function show(id) {
  document.getElementById(id).classList.remove('hidden');
  document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}
