## 2026-05-15 - CSP and DOM XSS Prevention
**Vulnerability:** Use of innerHTML without a Content Security Policy.
**Learning:** Emptying elements via innerHTML violates strict CSP require-trusted-types-for 'script', requiring safer alternatives like textContent.
**Prevention:** Enforce strict CSP with trusted-types 'none' and use textContent for DOM manipulation.
