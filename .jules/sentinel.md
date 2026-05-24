## 2026-05-24 - DOM-based XSS Prevention via Strict CSP and Trusted Types
**Vulnerability:** Use of innerHTML for DOM clearing alongside absence of Content Security Policy allows potential XSS if user input is introduced.
**Learning:** A strict CSP requiring trusted types (trusted-types 'none'; require-trusted-types-for 'script') prevents the use of dangerous DOM sinks like innerHTML, forcing the use of safer alternatives like textContent.
**Prevention:** Always enforce a strict CSP with Trusted Types for modern applications and default to safe DOM manipulation APIs like textContent or createElement.
