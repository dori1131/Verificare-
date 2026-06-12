## 2026-06-12 - Trusted Types CSP Lockdown
**Vulnerability:** Use of innerHTML without Trusted Types and lack of Content Security Policy.
**Learning:** Assigning an empty string to innerHTML throws errors under a strict require-trusted-types-for 'script' CSP. Safe alternatives like textContent must be used.
**Prevention:** Implement strict CSP with trusted-types 'none' and standardizes on safe DOM manipulation methods.
