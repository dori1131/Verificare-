## 2026-05-24 - [HIGH] Trusted Types and CSP lockdown
**Vulnerability:** The application was vulnerable to DOM-based XSS due to the use of unsafe sinks like `innerHTML` and lacked a strict Content Security Policy (CSP).
**Learning:** Even seemingly harmless assignments like `element.innerHTML = ''` will throw errors when a strict `require-trusted-types-for 'script'` CSP is enforced. Safe alternatives like `textContent` must be used to ensure CSP compliance.
**Prevention:** Always use safe DOM manipulation methods (e.g., `textContent`, `createElement`) and enforce a strict CSP including `trusted-types 'none';` to prevent policy creation and DOM-based XSS.
