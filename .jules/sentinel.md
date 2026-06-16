## 2026-06-16 - Prevent DOM XSS with Trusted Types Lockdown
**Vulnerability:** Use of innerHTML without sanitization can lead to DOM-based XSS when CSP is absent or weak.
**Learning:** Enforcing a strict CSP with `require-trusted-types-for 'script'` and `trusted-types 'none'` effectively locks down all unsafe DOM manipulation sinks. However, it requires replacing all `innerHTML` assignments with safe alternatives like `textContent` or `createElement` to prevent browser enforcement errors, even when assigning empty strings.
**Prevention:** Always use safe DOM APIs (textContent, setAttribute) instead of innerHTML, and implement a strict Trusted Types CSP policy to enforce this at the browser level.
