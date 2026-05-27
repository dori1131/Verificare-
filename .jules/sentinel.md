## 2026-05-27 - [Strict CSP with Trusted Types Lockdown]
**Vulnerability:** The application was missing a Content Security Policy (CSP) and used unsafe DOM manipulation (`innerHTML`), opening it up to DOM-based XSS attacks.
**Learning:** Adding a strict CSP with `require-trusted-types-for 'script'` and `trusted-types 'none'` effectively locks down unsafe sinks, but requires changing those sinks (like `innerHTML`) to safe alternatives (like `textContent`).
**Prevention:** Always use safe DOM manipulation methods (`textContent`, `createElement`) by default and implement strict CSP and Trusted Types early in the development lifecycle.
