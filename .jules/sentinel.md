## 2026-05-26 - Prevent DOM XSS and Enforce Strict CSP
**Vulnerability:** Use of unsafe sink `innerHTML` and missing CSP.
**Learning:** Even clearing an element with `innerHTML = ''` violates strict Trusted Types policy.
**Prevention:** Use safe DOM methods like `textContent` and enforce CSP with Trusted Types lockdown.
