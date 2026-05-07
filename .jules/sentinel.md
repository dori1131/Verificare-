## 2026-05-07 - Strict CSP with Trusted Types Lockdown
**Vulnerability:** DOM-based XSS via unsafe sinks (innerHTML) and Clickjacking via missing frame restrictions.
**Learning:** Implementing Trusted Types (`trusted-types 'none'`) forces the use of safe sinks (textContent). Clickjacking defense on a static site requires client-side frame-busting scripts allowed via specific SHA-256 hashes in the CSP.
**Prevention:** Default to safe DOM manipulation (textContent), enforce Trusted Types, and use specific script hashes for static clickjacking defense.
