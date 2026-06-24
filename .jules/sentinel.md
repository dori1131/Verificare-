## 2026-06-24 - Enforce Strict CSP with Trusted Types Lockdown
**Vulnerability:** The application lacked a Content Security Policy (CSP) and used unsafe DOM manipulation sinks (e.g., innerHTML), making it vulnerable to DOM-based XSS.
**Learning:** Enforcing a strict CSP with `require-trusted-types-for 'script'; trusted-types 'none';` completely eliminates the attack surface of DOM-based XSS by disabling all unsafe sinks.
**Prevention:** Always implement a strict CSP that locks down Trusted Types and standardize on safe DOM manipulation methods like `textContent` over unsafe sinks like `innerHTML`.
