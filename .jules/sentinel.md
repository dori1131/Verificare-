## 2026-06-16 - [Trusted Types Lockdown]
**Vulnerability:** The application used innerHTML for DOM clearing, which violates strict Trusted Types policies even when safe strings are used.
**Learning:** Assigning an empty string to innerHTML (e.g., element.innerHTML = '') is not an exploitable XSS vulnerability on its own, but it will throw errors when a strict require-trusted-types-for 'script' CSP is enforced.
**Prevention:** Always use safe alternatives like textContent = '' or replaceChildren() to ensure strict CSP compliance and prevent DOM-based XSS.
