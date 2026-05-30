## 2026-05-29 - Enforce Trusted Types and Strict CSP
**Vulnerability:** The application used innerHTML which, while not currently exploitable, violates strict Trusted Types policies.
**Learning:** Enforcing a strict CSP with require-trusted-types-for 'script' and trusted-types 'none' requires eliminating all unsafe DOM assignments like innerHTML.
**Prevention:** Standardize on safe DOM manipulation methods like textContent to ensure CSP compliance and prevent future DOM-based XSS.
