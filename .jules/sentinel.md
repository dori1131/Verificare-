## 2026-05-10 - [Strict CSP & Trusted Types Lockdown]
**Vulnerability:** Application lacked CSP restrictions and used unsafe DOM sinks like innerHTML.
**Learning:** Assigning an empty string to innerHTML causes errors under strict Trusted Types enforcement.
**Prevention:** Always use safe DOM sinks like textContent and enforce strict CSP by default.
