## 2026-06-17 - Enforce Strict CSP and Trusted Types
**Vulnerability:** Missing Content Security Policy (CSP) allowed potential execution of unauthorized scripts and data exfiltration, while the use of `innerHTML = ''` violated Trusted Types requirements.
**Learning:** Static applications without forms still need `form-action 'none'` to prevent data exfiltration via injected forms. Empty `innerHTML` assignments fail under strict `require-trusted-types-for 'script'`.
**Prevention:** Always implement a default-deny CSP (`default-src 'self'`), disable form submissions (`form-action 'none'`), lock down Trusted Types (`trusted-types 'none'; require-trusted-types-for 'script'`), and prefer safe DOM sinks like `textContent` over `innerHTML`.
