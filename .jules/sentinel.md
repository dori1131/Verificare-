## 2026-06-23 - Trusted Types and DOM Manipulation
**Vulnerability:** Use of unsafe DOM manipulation methods (e.g., `innerHTML = ''`) which, while not exploitable on their own, violate strict Trusted Types policies.
**Learning:** Enforcing a `trusted-types 'none'` CSP requires standardizing on safe DOM methods like `textContent` or `createElement` to prevent DOM-based XSS, even for clearing elements.
**Prevention:** Always use safe DOM APIs (e.g., `textContent`) and explicitly define a strict CSP including `require-trusted-types-for 'script'` and `trusted-types 'none'` to lock down the application.
