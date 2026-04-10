# 🚌 BusGo — Bus Reservation System

A fully functional **Bus Reservation System** built with HTML, CSS, and JavaScript (Vanilla). This is a college web development project that demonstrates a complete ticket booking workflow — from searching buses to seat selection, passenger details, and booking confirmation.

---

## 📸 Pages Overview

| Page | Description |
|------|-------------|
| **Home** | Landing page with bus search and popular routes |
| **Book Ticket** | 5-step booking wizard (search → bus → seat → details → confirm) |
| **My Bookings** | View, search, filter, cancel, and print bookings |
| **Admin Panel** | Dashboard with stats, booking management, and bus management |
| **Login / Register** | User authentication with localStorage |

---

## ✨ Features

- 🔍 **Smart Search** — Filter buses by route, date, and passenger count
- 💺 **Interactive Seat Map** — Visual seat picker with booked/available/selected states
- 🧾 **Booking Confirmation** — Unique reference number with printable ticket
- 📋 **My Bookings** — Manage and cancel reservations
- 🔐 **Admin Panel** — Password-protected dashboard with stats and bus management
- 👤 **User Auth** — Register and login system using localStorage
- 📱 **Responsive Design** — Works on mobile, tablet, and desktop
- 🖨️ **Print Tickets** — Print-ready boarding pass view

---

## 🗂️ Project Structure

```
bus-reservation-system/
│
├── index.html          # Home / Landing page
├── booking.html        # Ticket booking wizard
├── my-bookings.html    # User booking history
├── admin.html          # Admin panel
├── login.html          # Login page
├── register.html       # Registration page
│
├── css/
│   └── style.css       # All styles (responsive, themed)
│
└── js/
    ├── data.js         # Data layer (localStorage CRUD + sample data)
    ├── app.js          # Home page logic
    ├── booking.js      # Booking wizard logic
    ├── my-bookings.js  # Booking management logic
    ├── admin.js        # Admin panel logic
    └── auth.js         # Login / Registration logic
```

---

## 🚀 Getting Started

### Option 1 — Open directly in browser
No server required! Just open `index.html` in any modern web browser.

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/bus-reservation-system.git

# Open in browser
cd bus-reservation-system
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### Option 2 — Use Live Server (VS Code)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

---

## 🔑 Default Credentials

| Role | Username / Email | Password |
|------|-----------------|----------|
| Admin Panel | `admin` | `admin123` |
| Test User | Register a new account | Your choice |

> **Note:** All data is stored in the browser's `localStorage`. No backend server or database is required.

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| **HTML5** | Page structure and semantics |
| **CSS3** | Styling, flexbox/grid, responsive design, animations |
| **JavaScript (ES6+)** | Logic, DOM manipulation, localStorage |
| **Google Fonts** | Sora (headings) + Inter (body text) |
| **localStorage** | Client-side data persistence |

---

## 📦 No Dependencies

This project has **zero external dependencies** or npm packages. Everything runs in the browser natively.

---

## 🌟 Key Concepts Demonstrated

- DOM manipulation and event handling
- LocalStorage CRUD operations
- Multi-step form wizards
- Dynamic HTML rendering
- URL parameter passing between pages
- Responsive CSS Grid & Flexbox layouts
- Client-side form validation
- Print-optimised CSS

---

## 🔮 Possible Future Enhancements

- [ ] PHP + MySQL backend for real data persistence
- [ ] Email confirmation using EmailJS or similar
- [ ] Payment gateway integration (Stripe / PayPal)
- [ ] QR code generation for tickets
- [ ] Route maps with Google Maps API
- [ ] Multi-language support (i18n)

---

## 👨‍💻 Author

**Your Name**  
Student | Web Development  
College / University Name  
Year: 2025

---

## 📄 License

This project is created for educational purposes as a college assignment.  
Feel free to use it as a reference or learning resource.

---

> Built with ❤️ using pure HTML, CSS & JavaScript
