## 2026-05-19 - DOM XSS Defense with Trusted Types
**Vulnerability:** Application lacked CSP and used unsafe DOM manipulation (`innerHTML`) which could be exploited for XSS.
**Learning:** Enforcing `require-trusted-types-for 'script'` with `trusted-types 'none'` prevents all unsafe DOM assignments. The `form-action 'none'` directive must also be explicitly set in static apps since it does not fall back to `default-src`.
**Prevention:** Use safe DOM methods like `textContent` or `createElement` instead of `innerHTML`, and apply a strict CSP that explicitly locks down Trusted Types and form actions.
