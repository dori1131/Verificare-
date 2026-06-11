## 2026-06-11 - DOM XSS & CSP Lockdown
**Vulnerability:** innerHTML assignment without strict Content-Security-Policy and Trusted Types.
**Learning:** Empty string innerHTML assignments violate require-trusted-types-for 'script' CSP policy.
**Prevention:** Use textContent instead of innerHTML and enforce a strict CSP with trusted-types 'none'.
