# ⚡ ApexPlanet Auth Suite
### Task 2 — Interactive UI & Frontend Development
**Timeline:** Days 13–24 | **Intern:** Ayush Singh

---

## 📋 Overview

A complete, production-grade **Login & Registration UI** built for ApexPlanet Software Pvt. Ltd. Internship Task 2. Features Bootstrap 5 Mastery, custom theming, real-time JS validation, AJAX availability checks, and a fully responsive mobile-first design.

---

## 🗂 Project Structure

```
apex-auth/
├── index.html          ← Main HTML (Navbar, Hero, Auth Forms, Carousel, Footer)
├── css/
│   └── style.css       ← All custom styles + CSS variables theme system
├── js/
│   └── main.js         ← All JavaScript (validation, AJAX, animations, theme)
├── php/
│   └── check.php       ← AJAX endpoint — username/email availability
└── README.md
```

---

## ✅ Task Requirements Coverage

### 1. Bootstrap 5 Mastery
| Feature | Implementation |
|---|---|
| Grid System | `col-12 col-md-6 col-lg-4` throughout all sections |
| Responsive Utilities | `d-none d-lg-block`, `d-none d-sm-flex`, `d-none d-md-flex` |
| Navbar | Sticky, collapsible, with brand, links, theme toggle |
| Carousel | Testimonials carousel with indicators + controls |
| Cards | Feature cards with hover animations |
| Modals | Forgot Password, Terms of Service, About (3 modals) |
| Buttons | Primary, outline, social, auth buttons |
| Toast | Bootstrap Toast for notifications |

### 2. Custom Styling
- ✅ Custom CSS variable color palette (`--primary`, `--accent`, `--danger`, etc.)
- ✅ Google Fonts — **Syne** (headings) + **DM Sans** (body)
- ✅ Bootstrap Icons throughout
- ✅ Smooth scrolling, hover effects, transitions
- ✅ Dark / Light theme toggle with localStorage persistence

### 3. Form Handling with JavaScript
- ✅ Floating label inputs (animate on focus/fill)
- ✅ Login form validation (email format, password length)
- ✅ Registration form validation (name, username, email, password)
- ✅ Password match check (real-time on `oninput`)
- ✅ Password strength meter (4-level: weak → strong)
- ✅ Show / Hide password toggle on all password fields

### 4. AJAX Basics — Fetch data from PHP without reload
- ✅ `ajaxCheckUsername()` — debounced, calls `php/check.php?type=username&value=…`
- ✅ `ajaxCheckEmail()` — debounced, calls `php/check.php?type=email&value=…`
- ✅ Live ✓ / ✗ indicators beside inputs
- ✅ Loading spinner during async request
- ✅ `check.php` returns JSON: `{ "taken": true/false, "message": "..." }`

### 5. Project Development
- ✅ Login page (tab)
- ✅ Registration page (tab)
- ✅ Reusable Navbar component
- ✅ Reusable Footer component
- ✅ 100% Mobile-first responsive

---

## 🚀 Advanced Features (Beyond Requirements)

| Feature | Detail |
|---|---|
| Animated particle canvas | Connected network dots in background |
| Page scroll progress bar | Gradient bar at top of page |
| Scroll reveal animations | IntersectionObserver fade-in |
| Count-up numbers | Animated stat counters in hero |
| Dark / Light theme | CSS variables + localStorage |
| Active nav link tracking | Highlights current section |
| Success overlay | Animated pop-in on form submit |
| Social auth buttons | Google, GitHub, LinkedIn (UI) |
| Newsletter form | Email-validated subscription |
| Testimonials carousel | Auto-playing with indicators |

---

## 🛠 Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic structure |
| CSS3 | Custom properties, animations, Grid/Flex |
| JavaScript ES6+ | Validation, AJAX, Canvas, IntersectionObserver |
| Bootstrap 5.3 | Layout, components, utilities |
| Bootstrap Icons 1.11 | All icons |
| Google Fonts | Syne + DM Sans |
| PHP | AJAX endpoint (`check.php`) |

---

## 🖥 How to Run

### Option A: Directly in Browser (No PHP)
1. Open `index.html` in any browser
2. All JS features work (AJAX runs in simulation mode)

### Option B: With PHP (Full AJAX)
1. Place the `apex-auth/` folder in your server's root (`htdocs` / `www`)
2. Start Apache/XAMPP
3. Visit `http://localhost/apex-auth/`
4. AJAX calls will hit the real `check.php` endpoint

### Option C: VS Code Live Server
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

---

## 🧪 Test the AJAX Features

Try these **taken** usernames in the registration form:
`admin`, `ayush`, `tejas`, `john`, `test`, `user`, `apex`, `diwakar`

Try these **taken** emails:
`admin@apex.com`, `test@test.com`, `hello@apex.com`, `ayush@apex.com`

---

## 📸 Screenshots

> Add screenshots of Login, Register, Dark Mode, Mobile view here after recording your demo video.

---

## 📹 Demo Video

> [Link to 3–5 min demo video — upload to YouTube/Drive and paste link here]

---

## 👨‍💻 Author

**Ayush Singh**  
B.Tech CSE — Sharda University, Greater Noida  
ApexPlanet Software Pvt. Ltd. Intern — Task 2

---

*© 2026 ApexPlanet Software Pvt. Ltd.*
