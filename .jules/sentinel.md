## 2026-06-06 - Trusted Types Enforcement and DOM API Nuances
**Vulnerability:** Weak default Content Security Policy allowed potential DOM-based XSS.
**Learning:** Implementing `require-trusted-types-for 'script'` in CSP strictly restricts all DOM sinks. Even seemingly safe assignments like `element.innerHTML = ''` will trigger a Trusted Types policy violation and crash the application if no policy is created.
**Prevention:** Standardize on safe DOM manipulation methods like `textContent` or `createElement` instead of `innerHTML`, and enforce `trusted-types 'none'` when no dynamic HTML generation is required.
