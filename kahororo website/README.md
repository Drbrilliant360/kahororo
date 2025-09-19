Kahororo Secondary School — Static Website (HTML/CSS/JS)

Overview
This is a modern, accessible, mobile-first static website for Kahororo Secondary School. It uses pure HTML5, CSS3 and vanilla JavaScript. A lightweight demo admin (planned) stores content in localStorage; swapping to a backend later is straightforward.

How to run
- Option 1: Open index.html directly in a browser.
- Option 2: Serve with a simple HTTP server to avoid CORS for future features:
  - Python: python -m http.server 8080
  - Node: npx http-server . -p 8080 --silent

Structure
- index.html (Home)
- about.html, academics.html, campus.html, testimonials.html, contact.html
- admin/index.html (placeholder; CRUD coming next)
- css/style.css (theme, components, responsive)
- js/nav.js, js/slider.js, js/home.js, js/storage.js, js/calendar.js, js/contact.js
- assets/ (logo, hero images, PDFs, audio)

Demo data & storage
- Content is stored under localStorage key kahororo_cms_v1.
- On first load, demo content is seeded (news, announcements, events).
- For production, replace functions in js/storage.js with REST calls.

Suggested API (production)
- POST /api/auth/login
- GET/POST/PUT/DELETE /api/news
- GET/POST/PUT/DELETE /api/announcements
- GET/POST/PUT/DELETE /api/events
- POST /api/uploads (images)
- POST /api/contact

Accessibility
- Semantic HTML sections, keyboard-focusable controls, visible focus rings.
- Carousels support keyboard arrows and pause on hover.
- Respects prefers-reduced-motion.

Security note
- Admin demo will use a hardcoded credential only for local demo. Do NOT use in production. Replace with server-side authentication, sessions, and a database.

Performance & SEO
- Responsive images via picture/srcset on hero.
- Lazy loading images, reserved aspect-ratio to minimize CLS.
- Basic OpenGraph tags and canonical links included on home.

Tests/checklist
- Verify responsiveness at 320px, 768px, 1366px.
- Test hero slider autoplay and manual navigation.
- Test dropdown disclosure keyboard access.
- Add a news post (via seed for now) and confirm it appears on Home preview.
- Submit contact form; observe network POST and offline fallback to localStorage.


