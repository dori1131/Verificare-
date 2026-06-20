## 2026-06-19 - DOM XSS & CSP Lockdown
**Vulnerability:** The application lacks a Content Security Policy (CSP) and uses unsafe DOM sinks (innerHTML), risking DOM-based XSS attacks.
**Learning:** Even safe assignments like innerHTML = '' will fail when a strict 'require-trusted-types-for script' policy is enforced, requiring the use of safe alternatives like textContent.
**Prevention:** Enforce a strict CSP with 'form-action none' and 'trusted-types none', and strictly standardize on safe DOM properties like textContent for all manipulations.
