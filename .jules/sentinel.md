## 2026-06-01 - Enforce Trusted Types and remove DOM XSS sinks
**Vulnerability:** Use of innerHTML without Trusted Types lockdown allows potential DOM-based XSS.
**Learning:** Enforcing require-trusted-types-for 'script' and trusted-types 'none' prevents DOM XSS, but requires replacing innerHTML with textContent first to avoid runtime errors.
**Prevention:** Always use safe DOM manipulation methods like textContent and enforce strict CSP with Trusted Types lockdown.
