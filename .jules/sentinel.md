## 2026-06-26 - DOM XSS & Trusted Types Lockdown
**Vulnerability:** innerHTML usage allowed DOM XSS, blocked by strict Trusted Types CSP.
**Learning:** The application enforces a strict Content Security Policy including Trusted Types locked down with "trusted-types 'none'".
**Prevention:** Use safe DOM manipulation methods like textContent instead of innerHTML.
