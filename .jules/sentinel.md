## 2026-06-03 - Enforce Strict CSP and Fix DOM-based XSS Risk
**Vulnerability:** Missing Content Security Policy (CSP) and unsafe DOM manipulation (innerHTML) allowing potential XSS.
**Learning:** Even without current injection points, defense-in-depth requires strict CSP and avoiding unsafe sinks like innerHTML. Trusted Types lockdown prevents future policy creation bypasses.
**Prevention:** Implement default-src 'self' and require-trusted-types-for 'script'. Use safe DOM APIs like textContent instead of innerHTML.
