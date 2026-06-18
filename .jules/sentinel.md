## 2026-06-18 - DOM XSS & CSP Trusted Types Lockdown
**Vulnerability:** Use of unsafe DOM sinks like innerHTML without Trusted Types enforcement.
**Learning:** Even emptying an element with innerHTML='' fails when strict Trusted Types are enforced, requiring textContent.
**Prevention:** Standardize on safe DOM manipulation methods (textContent) and enforce strict CSP with trusted-types 'none'.
