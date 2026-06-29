## 2026-06-29 - [Strict CSP & Trusted Types Lockdown]
**Vulnerability:** The application lacked a Content Security Policy (CSP), leaving it vulnerable to XSS, and used the unsafe `innerHTML` sink, which is incompatible with Trusted Types.
**Learning:** Using `innerHTML=''` throws errors under a strict `require-trusted-types-for 'script'` CSP. Safe DOM manipulation methods like `textContent` are required for CSP compliance.
**Prevention:** Enforce a strict CSP with `trusted-types 'none'` and consistently use `textContent` or `createElement` to prevent DOM-based XSS.
