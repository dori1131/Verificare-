## 2026-07-05 - CSP and Trusted Types Lockdown
**Vulnerability:** Missing Content Security Policy and unrestricted use of unsafe DOM sinks (`innerHTML`) allowed potential DOM-based XSS and policy creation.
**Learning:** Enforcing `require-trusted-types-for 'script'` alongside `trusted-types 'none'` effectively prevents string-to-DOM injection vulnerabilities by requiring safe alternatives like `textContent`.
**Prevention:** Always define a strict CSP including `form-action 'none'` and Trusted Types lockdown for static HTML applications, and standardize on safe DOM manipulation methods.
