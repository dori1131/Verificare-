## 2026-05-28 - Enforcing Trusted Types via CSP
**Vulnerability:** Use of `innerHTML` can introduce DOM-based XSS when untrusted input is assigned. Even empty string assignments fail under strict Trusted Types enforcement.
**Learning:** Enforcing `require-trusted-types-for 'script'` and `trusted-types 'none'` via CSP provides robust defense against DOM XSS, but requires replacing unsafe sinks like `innerHTML` with safe alternatives like `textContent`.
**Prevention:** Use `textContent` or `createElement` instead of `innerHTML`, and implement a strict CSP with Trusted Types locked down and `form-action 'none'`.
