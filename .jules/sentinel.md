## 2026-05-22 - DOM XSS via Trusted Types Lockdown
**Vulnerability:** Use of `innerHTML` in `script.js` which is an unsafe sink and throws errors when strict `require-trusted-types-for 'script'` CSP is enforced.
**Learning:** Enforcing a strict Trusted Types CSP is an effective defense-in-depth measure, but requires standardizing on safe DOM manipulation methods.
**Prevention:** Replace unsafe sinks like `innerHTML` with safe alternatives like `textContent` or `createElement` to ensure CSP compliance and prevent DOM-based XSS.
