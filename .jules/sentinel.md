## 2026-06-04 - Enforce Strict CSP with Trusted Types Lockdown
**Vulnerability:** XSS vulnerability through unsafe DOM assignment to innerHTML and lacking CSP enforcement.
**Learning:** Empty string assignments to innerHTML error out under strict CSP with Trusted Types enforcement; Content Security Policy form-action should explicitly default to none in static apps without forms.
**Prevention:** Use textContent over innerHTML consistently, and always apply strict CSP including Trusted Types in static applications.
