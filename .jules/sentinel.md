## 2026-06-26 - Strict CSP and Trusted Types Lockdown
**Vulnerability:** Unrestricted DOM manipulation allowing potential DOM-based XSS if an attacker controls input.
**Learning:** Assigning an empty string to `innerHTML` triggers Trusted Types violations when `require-trusted-types-for 'script'` is enforced.
**Prevention:** Use a strict Content Security Policy (CSP) with `trusted-types 'none'` and enforce safe DOM manipulation methods like `textContent` over unsafe sinks like `innerHTML`.
