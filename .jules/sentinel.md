## 2026-05-18 - Strict CSP with Trusted Types Lockdown
**Vulnerability:** Missing Content Security Policy allows potential XSS, data exfiltration via injected forms, and DOM-based XSS through sinks like innerHTML.
**Learning:** Enforcing require-trusted-types-for 'script' and trusted-types 'none' prevents all Trusted Type policy creation, strictly locking down unsafe DOM sinks. The form-action directive must be explicitly set to 'none' since it doesn't fall back to default-src.
**Prevention:** Always use safe DOM manipulation methods like textContent and explicitly define form-action 'none' in CSP for static applications without forms.
