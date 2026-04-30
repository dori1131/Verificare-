## 2024-10-25 - DOM XSS and Trusted Types Lockdown
**Vulnerability:** The application used `innerHTML` which is an unsafe DOM manipulation method that can lead to DOM-based XSS.
**Learning:** Enforcing Trusted Types via CSP is an effective way to prevent DOM XSS vulnerabilities at the browser level.
**Prevention:** Use safe DOM methods like `textContent` and enforce a strict CSP with `trusted-types 'none'` and `require-trusted-types-for 'script'`.
