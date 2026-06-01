## 2026-05-31 - DOM XSS and Trusted Types Lockdown
**Vulnerability:** Use of innerHTML without Trusted Types lockdown, making it vulnerable to DOM-based XSS when strict Content Security Policies (require-trusted-types-for 'script') are applied.
**Learning:** Assigning an empty string to innerHTML (e.g., element.innerHTML = '') will throw errors when a strict require-trusted-types-for 'script' CSP is enforced.
**Prevention:** Always use safe DOM manipulation methods like textContent instead of innerHTML to ensure CSP compliance and prevent DOM-based XSS.
