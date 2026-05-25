## 2026-05-25 - Enforce CSP and Trusted Types
**Vulnerability:** Application lacked CSP and used unsafe DOM sinks like innerHTML, making it vulnerable to XSS and policy creation.
**Learning:** Empty string assignments to innerHTML throw errors under strict Trusted Types.
**Prevention:** Enforce strict CSP with require-trusted-types-for 'script' and trusted-types 'none', and strictly use safe DOM methods like textContent.
