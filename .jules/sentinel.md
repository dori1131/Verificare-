## 2026-06-05 - Enforce Strict CSP with Trusted Types Lockdown
**Vulnerability:** Application lacked CSP, allowing potential XSS and data exfiltration, and used unsafe DOM APIs (innerHTML).
**Learning:** Even static apps without inline scripts need strict CSP (default-src 'self', form-action 'none') to prevent injection, and Trusted Types lockdown (trusted-types 'none') to prevent unsafe DOM assignments.
**Prevention:** Always define a strict CSP including form-action 'none' and require-trusted-types-for 'script', and use safe DOM methods like textContent over innerHTML.
