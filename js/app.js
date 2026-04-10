// ============================================================
//  BusGo — app.js  (index.html helpers)
// ============================================================

function toggleMenu() {
  const links = document.querySelector('.nav-links');
  links.classList.toggle('open');
}

function swapCities() {
  const from = document.getElementById('from');
  const to   = document.getElementById('to');
  const tmp  = from.value;
  from.value = to.value;
  to.value   = tmp;
}

function searchBuses() {
  const from  = document.getElementById('from').value;
  const to    = document.getElementById('to').value;
  const date  = document.getElementById('travel-date').value;
  const pass  = document.getElementById('passengers').value;

  if (!from) { alert('Please select a departure city.'); return; }
  if (!to)   { alert('Please select a destination city.'); return; }
  if (from === to) { alert('Departure and destination cannot be the same city.'); return; }

  window.location.href = `booking.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}&passengers=${pass}`;
}
