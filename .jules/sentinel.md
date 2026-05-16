## 2026-05-16 - [Strict CSP & Trusted Types Lockdown]
**Vulnerability:** Missing Content Security Policy and use of unsafe innerHTML assignment.
**Learning:** To prevent DOM-based XSS, strict CSP with Trusted Types should be used, requiring safe DOM sinks like textContent over innerHTML.
**Prevention:** Always enforce CSP and use secure DOM manipulation methods.
