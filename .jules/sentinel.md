## 2026-06-07 - DOM XSS Defense and Trusted Types
**Vulnerability:** Use of `innerHTML` creates potential DOM XSS vulnerabilities when dealing with user or external input, especially lacking a strict CSP.
**Learning:** Enforcing `require-trusted-types-for 'script'` and `trusted-types 'none'` blocks all usage of `innerHTML` (even with empty strings) natively in the browser, preventing DOM-based injection attacks entirely.
**Prevention:** Always use safe DOM manipulation methods like `textContent` or `createElement` instead of `innerHTML`. Pair this with a strict CSP enforcing Trusted Types.
