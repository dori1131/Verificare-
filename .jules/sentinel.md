## 2026-05-11 - Trusted Types CSP Lockdown
**Vulnerability:** Use of innerHTML without Trusted Types enforcement allows potential DOM XSS.
**Learning:** Assigning an empty string to innerHTML throws errors when require-trusted-types-for 'script' is enforced.
**Prevention:** Standardize on safe DOM manipulation methods like textContent and enforce strict CSP.
