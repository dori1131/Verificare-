## 2026-07-03 - DOM XSS & Trusted Types Lockdown
**Vulnerability:** Application lacked CSP and used unsafe DOM sinks (`innerHTML`) which could lead to DOM XSS if inputs are unescaped.
**Learning:** Enforcing a strict CSP with `require-trusted-types-for 'script'` and `trusted-types 'none'` effectively locks down all unsafe DOM sinks and policy creation.
**Prevention:** Use `textContent` or safe alternatives for DOM manipulation and mandate strict CSP on all HTML entry points.
