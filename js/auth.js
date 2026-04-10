// ============================================================
//  BusGo — auth.js
// ============================================================

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

function loginUser() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-password').value;
  const errEl = document.getElementById('login-error');

  errEl.classList.add('hidden');

  if (!email || !pass) {
    errEl.textContent = 'Please fill in all fields.';
    errEl.classList.remove('hidden');
    return;
  }

  const users = getUsers();
  const user  = users.find(u => u.email === email && u.password === pass);

  if (!user) {
    errEl.textContent = 'Invalid email or password. Please try again.';
    errEl.classList.remove('hidden');
    return;
  }

  localStorage.setItem('busgo_logged_in', JSON.stringify({ name: user.firstName + ' ' + user.lastName, email: user.email }));
  alert(`Welcome back, ${user.firstName}! You are now logged in.`);
  window.location.href = 'index.html';
}

function registerUser() {
  const fname   = document.getElementById('reg-fname').value.trim();
  const lname   = document.getElementById('reg-lname').value.trim();
  const email   = document.getElementById('reg-email').value.trim();
  const phone   = document.getElementById('reg-phone').value.trim();
  const pass    = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;
  const errEl   = document.getElementById('reg-error');
  const sucEl   = document.getElementById('reg-success');

  errEl.classList.add('hidden');
  sucEl.classList.add('hidden');

  if (!fname || !lname || !email || !pass || !confirm) {
    errEl.textContent = 'Please fill in all required fields.';
    errEl.classList.remove('hidden');
    return;
  }
  if (pass.length < 6) {
    errEl.textContent = 'Password must be at least 6 characters.';
    errEl.classList.remove('hidden');
    return;
  }
  if (pass !== confirm) {
    errEl.textContent = 'Passwords do not match.';
    errEl.classList.remove('hidden');
    return;
  }
  if (!email.includes('@')) {
    errEl.textContent = 'Please enter a valid email address.';
    errEl.classList.remove('hidden');
    return;
  }

  const users = getUsers();
  if (users.find(u => u.email === email)) {
    errEl.textContent = 'An account with this email already exists.';
    errEl.classList.remove('hidden');
    return;
  }

  users.push({ firstName: fname, lastName: lname, email, phone, password: pass, createdAt: new Date().toISOString() });
  saveUsers(users);

  sucEl.textContent = `Account created successfully! Welcome, ${fname}! Redirecting to login...`;
  sucEl.classList.remove('hidden');

  setTimeout(() => window.location.href = 'login.html', 2000);
}
