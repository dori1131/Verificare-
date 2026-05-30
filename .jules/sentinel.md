## 2026-05-30 - Trusted Types CSP Lockdown
**Vulnerability:** Unsafe DOM sinks like innerHTML and missing CSP allow DOM-based XSS.
**Learning:** Even benign assignments like innerHTML = '' can violate strict Trusted Types policies. The CSP form-action directive does not fall back to default-src.
**Prevention:** Enforce strict CSP with default-src 'self', require-trusted-types-for 'script', trusted-types 'none', and form-action 'none'. Replace innerHTML with textContent.
