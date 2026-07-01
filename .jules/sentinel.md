## 2026-07-01 - Enforce Strict CSP with Trusted Types
**Vulnerability:** The application lacks a Content Security Policy (CSP) and relies on unsafe DOM sinks (innerHTML), creating a potential pathway for DOM-based XSS attacks.
**Learning:** Even safe assignments like innerHTML = '' will violate a require-trusted-types-for 'script' CSP. Using innerHTML must be replaced with safe alternatives when migrating to Trusted Types.
**Prevention:** Implement a strict CSP in all web applications, lock down Trusted Types with trusted-types 'none', and standardize on safe DOM manipulation methods such as textContent globally.
