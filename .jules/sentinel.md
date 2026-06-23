## 2026-06-23 - Trusted Types and Strict CSP Lockdown
**Vulnerability:** The application lacks a Content Security Policy (CSP), leaving it vulnerable to XSS and data exfiltration. Additionally, using `innerHTML` violates strict Trusted Types policies.
**Learning:** Using `innerHTML` for empty strings triggers violations under `require-trusted-types-for 'script'`. Safer DOM methods like `textContent` are required. `form-action 'none'` must be explicitly defined as it doesn't fallback to `default-src`.
**Prevention:** Enforce a strict CSP meta tag with `default-src 'self'; require-trusted-types-for 'script'; trusted-types 'none'; form-action 'none'; base-uri 'none';`. Standardize on safe DOM manipulation methods like `textContent`.
