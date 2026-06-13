## 2026-06-13 - Enforce Strict CSP and Trusted Types Lockdown
**Vulnerability:** Missing Content Security Policy allows XSS execution, and usage of `innerHTML` without Trusted Types enforcement.
**Learning:** Enforcing `require-trusted-types-for 'script'` combined with `trusted-types 'none'` effectively prevents the creation of any Trusted Types policies, locking down unsafe DOM sinks.
**Prevention:** Always define a strict CSP including Trusted Types and `form-action 'none'` for static applications without forms, and use safe DOM manipulation like `textContent` instead of `innerHTML`.
