## 2026-05-21 - Implement Strict CSP with Trusted Types
**Vulnerability:** The application lacks a Content Security Policy (CSP), leaving it vulnerable to XSS and data exfiltration. Unsafe sinks like innerHTML are used.
**Learning:** Enforcing require-trusted-types-for 'script' effectively locks down unsafe DOM manipulation methods, but requires proactive refactoring of benign assignments like innerHTML to safe alternatives like textContent.
**Prevention:** Always establish a strict CSP and Trusted Types policy at project inception, and standardize on safe DOM APIs to prevent DOM-based XSS vulnerabilities.
