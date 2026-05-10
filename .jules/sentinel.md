## 2026-05-10 - DOM XSS Defense with Trusted Types
**Vulnerability:** Use of unsafe DOM sinks like `innerHTML` even with empty strings violates strict Content Security Policies that require Trusted Types.
**Learning:** Assigning an empty string to `innerHTML` is not an exploitable XSS on its own, but it will throw errors when a strict `require-trusted-types-for 'script'` CSP is enforced.
**Prevention:** Enforce a strict CSP including `trusted-types 'none'` and standardize on safe DOM manipulation methods like `textContent` over `innerHTML`.
