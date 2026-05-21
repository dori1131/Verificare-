## 2026-05-21 - [Strict CSP and Trusted Types Lockdown]
**Vulnerability:** Missing CSP and use of unsafe DOM sinks like innerHTML allowed potential DOM-based XSS.
**Learning:** Static apps must use form-action 'none' explicitly, and assigning empty strings to innerHTML violates strict Trusted Types.
**Prevention:** Use textContent for safe DOM manipulation and enforce trusted-types 'none' and require-trusted-types-for 'script'.
